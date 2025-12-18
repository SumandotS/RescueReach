import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./db-storage"; // ✅ using Neon PostgreSQL
import { overpassService, getAddressFromCoordinates } from "./overpass-service"; // ✅ added helper
import { insertIncidentSchema, insertSosAlertSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // 🏥 Emergency Services routes
  app.get("/api/emergency-services", async (req, res) => {
    try {
      const { lat, lon, useReal } = req.query;

      if (lat && lon && useReal === "true") {
        const latitude = parseFloat(lat as string);
        const longitude = parseFloat(lon as string);

        if (isNaN(latitude) || isNaN(longitude)) {
          return res.status(400).json({ message: "Invalid coordinates provided" });
        }

        try {
          const realServices = await overpassService.getNearbyEmergencyServices(latitude, longitude);
          if (realServices && realServices.length > 0) {
            return res.json(realServices);
          }
        } catch (overpassError) {
          console.warn("⚠️ Overpass API failed, falling back to stored services:", overpassError);
          // Continue to fallback to stored services
        }
      }

      // Fallback to stored services
      const services = await storage.getEmergencyServices();
      res.json(services);
    } catch (error) {
      console.error("❌ Error fetching emergency services:", error);
      res.status(500).json({ message: "Failed to fetch emergency services", error: (error as Error).message });
    }
  });

  app.get("/api/emergency-services/:type", async (req, res) => {
    try {
      const { type } = req.params;
      const services = await storage.getEmergencyServicesByType(type);
      res.json(services);
    } catch (error) {
      console.error("❌ Error fetching emergency services by type:", error);
      res.status(500).json({ message: "Failed to fetch emergency services by type", error: (error as Error).message });
    }
  });

  // 🚨 Incidents routes
  app.get("/api/incidents", async (_req, res) => {
    try {
      const incidents = await storage.getIncidents();
      res.json(incidents);
    } catch (error) {
      console.error("❌ Error fetching incidents:", error);
      res.status(500).json({ message: "Failed to fetch incidents", error: (error as Error).message });
    }
  });

  app.get("/api/incidents/active", async (_req, res) => {
    try {
      const incidents = await storage.getActiveIncidents();
      res.json(incidents);
    } catch (err) {
      console.error("❌ Error fetching active incidents:", err);
      res.status(500).json({ message: "Server error", error: (err as Error).message });
    }
  });

  // ✅ --- POST /api/incidents (Enhanced with Reverse Geocoding) ---
  app.post("/api/incidents", async (req, res) => {
    try {
      const data = insertIncidentSchema.parse({
        ...req.body,
        latitude: Number(req.body.latitude),
        longitude: Number(req.body.longitude),
        reportedBy: req.body.reportedBy || "Anonymous",
      });

      // ✅ Automatically fill address using reverse geocoding if not provided
      let address = data.address;
      if (!address && data.latitude && data.longitude) {
        try {
          address = await getAddressFromCoordinates(data.latitude, data.longitude);
        } catch (geoError) {
          console.warn("⚠️ Reverse geocoding failed:", geoError);
          address = "Unknown location";
        }
      }

      const incident = await storage.createIncident({
        ...data,
        address,
      });

      res.status(200).json(incident);
    } catch (error) {
      console.error("❌ Failed to create incident:", error);
      res.status(400).json({ error: "Failed to create incident", details: (error as Error).message });
    }
  });

  app.patch("/api/incidents/:id/status", async (req, res) => {
    try {
      console.log("📝 Status update request received:", { params: req.params, body: req.body });
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        console.warn("⚠️ No status provided in request body");
        return res.status(400).json({ message: "Status is required" });
      }

      console.log("🔄 Attempting to update incident:", { id, status });
      const incident = await storage.updateIncidentStatus(parseInt(id), status);
      
      if (!incident) {
        console.warn("⚠️ Incident not found:", id);
        return res.status(404).json({ message: "Incident not found" });
      }

      console.log("✅ Incident status updated successfully:", { id, status, incident });
      res.json(incident);
    } catch (error) {
      console.error("❌ Error updating incident status:", { error: error instanceof Error ? error.message : error, stack: error instanceof Error ? error.stack : undefined });
      res.status(500).json({ message: "Failed to update incident status", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  // 🆘 SOS Alerts routes
  app.get("/api/sos-alerts", async (_req, res) => {
    try {
      const alerts = await storage.getActiveSosAlerts();
      res.json(alerts);
    } catch (error) {
      console.error("❌ Error fetching SOS alerts:", error);
      res.status(500).json({ message: "Failed to fetch SOS alerts", error: (error as Error).message });
    }
  });

  // ✅ --- POST /api/sos-alerts ---
  app.post("/api/sos-alerts", async (req, res) => {
    try {
      const body = insertSosAlertSchema.parse({
        ...req.body,
        latitude: Number(req.body.latitude),
        longitude: Number(req.body.longitude),
        isActive: true,
      });

      const alert = await storage.createSosAlert(body);
      res.json(alert);
    } catch (err) {
      console.error("❌ Failed to create SOS alert:", err);
      res.status(400).json({ error: "Invalid SOS alert data", details: err });
    }
  });

  app.patch("/api/sos-alerts/:id/deactivate", async (req, res) => {
    try {
      const { id } = req.params;
      const alert = await storage.deactivateSosAlert(parseInt(id));

      if (!alert) {
        return res.status(404).json({ message: "SOS alert not found" });
      }

      res.json(alert);
    } catch (error) {
      console.error("❌ Error deactivating SOS alert:", error);
      res.status(500).json({ message: "Failed to deactivate SOS alert", error: (error as Error).message });
    }
  });

  // 👥 Response Teams routes
  app.get("/api/response-teams", async (_req, res) => {
    try {
      const teams = await storage.getResponseTeams();
      res.json(teams);
    } catch (error) {
      console.error("❌ Error fetching response teams:", error);
      res.status(500).json({ message: "Failed to fetch response teams", error: (error as Error).message });
    }
  });

  app.get("/api/response-teams/available", async (_req, res) => {
    try {
      const teams = await storage.getAvailableResponseTeams();
      res.json(teams);
    } catch (error) {
      console.error("❌ Error fetching available response teams:", error);
      res.status(500).json({ message: "Failed to fetch available response teams", error: (error as Error).message });
    }
  });

  app.patch("/api/response-teams/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status, latitude, longitude } = req.body;

      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }

      const team = await storage.updateResponseTeamStatus(
        parseInt(id),
        status,
        latitude,
        longitude
      );

      if (!team) {
        return res.status(404).json({ message: "Response team not found" });
      }

      res.json(team);
    } catch (error) {
      console.error("❌ Error updating response team status:", error);
      res.status(500).json({ message: "Failed to update response team status", error: (error as Error).message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
