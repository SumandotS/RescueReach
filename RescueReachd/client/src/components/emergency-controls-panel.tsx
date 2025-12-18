import { useQuery } from "@tanstack/react-query";
import {
  Phone,
  AlertTriangle,
  Navigation,
  Hospital,
  Shield,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import type { EmergencyService, Incident } from "@shared/schema";

interface Location {
  latitude: number;
  longitude: number;
}

interface EmergencyControlsPanelProps {
  onSOSActivation: () => void;
  onReportIncident: () => void;
  userLocation: Location | null;
}

export function EmergencyControlsPanel({
  onSOSActivation,
  onReportIncident,
  userLocation,
}: EmergencyControlsPanelProps) {
  const { data: emergencyServices = [], isLoading: servicesLoading } = useQuery<
    EmergencyService[]
  >({
    queryKey: [
      "/api/emergency-services",
      userLocation?.latitude,
      userLocation?.longitude,
    ],
    queryFn: async () => {
      if (userLocation) {
        const response = await fetch(
          `/api/emergency-services?lat=${userLocation.latitude}&lon=${userLocation.longitude}&useReal=true`,
        );
        if (!response.ok)
          throw new Error("Failed to fetch real emergency services");
        return response.json();
      } else {
        const response = await fetch("/api/emergency-services");
        if (!response.ok) throw new Error("Failed to fetch emergency services");
        return response.json();
      }
    },
    enabled: true,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const { data: recentIncidents = [] } = useQuery<Incident[]>({
    queryKey: ["/api/incidents/active"],
  });

  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ) => {
    const R = 3959;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const getServiceIcon = (type: string) => {
    switch (type) {
      case "hospital":
        return <Hospital className="h-4 w-4" />;
      case "police":
        return <Shield className="h-4 w-4" />;
      case "fire":
        return <Flame className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getServiceColor = (type: string) => {
    switch (type) {
      case "hospital":
        return "bg-red-600 hover:bg-red-700";
      case "police":
        return "bg-blue-600 hover:bg-blue-700";
      case "fire":
        return "bg-orange-600 hover:bg-orange-700";
      default:
        return "bg-gray-600 hover:bg-gray-700";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "outline";
    }
  };

  // ✅ FINAL FIXED VERSION — WORKS FOR TIMESTAMP NUMBERS & STRINGS
  const formatTimeAgo = (dateInput: any) => {
    try {
      if (!dateInput) return "Just now";

      let date: Date;

      // Handle numbers (timestamps like 1700000000000)
      if (typeof dateInput === "number") {
        date = new Date(dateInput);
      }
      // Handle numeric strings
      else if (typeof dateInput === "string" && /^\d+$/.test(dateInput)) {
        date = new Date(parseInt(dateInput));
      }
      // Handle ISO strings
      else if (typeof dateInput === "string") {
        date = new Date(dateInput);
      }
      // Already a Date object
      else {
        date = dateInput;
      }

      // Prevent invalid or epoch (1970) timestamps
      if (isNaN(date.getTime()) || date.getTime() < 100000000000) {
        return "Just now";
      }

      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;

      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return "Just now";
    }
  };

  const handleCall112 = () => {
    window.location.href = "tel:112";
  };

  const handleDirectionsToService = (service: EmergencyService) => {
    if (!userLocation) return;
    const url = `https://www.google.com/maps/dir/${userLocation.latitude},${userLocation.longitude}/${service.latitude},${service.longitude}`;
    window.open(url, "_blank");
  };

  const nearbyServices = emergencyServices
    .map((service) => ({
      ...service,
      distance: userLocation
        ? calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            parseFloat(service.latitude),
            parseFloat(service.longitude),
          )
        : 0,
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t shadow-2xl lg:relative lg:w-96 lg:min-h-screen lg:border-l lg:border-t-0 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* SOS BUTTON */}
        <div className="text-center">
          <Button
            onClick={onSOSActivation}
            className="w-32 h-32 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-xl transform hover:scale-105"
          >
            <AlertTriangle className="h-8 w-8 mb-2" />
            <span className="text-lg font-bold">SOS</span>
          </Button>
        </div>

        {/* QUICK ACTIONS */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={onReportIncident}
            className="p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
          >
            <AlertTriangle className="h-6 w-6 mb-2" /> Report Incident
          </Button>
          <Button
            onClick={handleCall112}
            className="p-4 bg-green-600 hover:bg-green-700 text-white rounded-xl"
          >
            <Phone className="h-6 w-6 mb-2" /> Call 112
          </Button>
        </div>

        {/* RECENT INCIDENTS */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Recent Incidents</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {recentIncidents.length > 0 ? (
              recentIncidents.slice(0, 3).map((incident) => (
                <div
                  key={incident.id}
                  className="flex items-start space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
                >
                  <AlertTriangle className="h-4 w-4 text-orange-600 mt-1" />

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm capitalize">
                        {incident.type.replace("_", " ")} Emergency
                      </p>
                      <Badge
                        variant={getSeverityColor(incident.severity)}
                        className="text-xs"
                      >
                        {incident.severity}
                      </Badge>
                    </div>

                    <p className="text-xs text-gray-600">
                      {incident.address &&
                      incident.address !== "Unknown location"
                        ? incident.address
                        : `${Number(incident.latitude).toFixed(4)}, ${Number(incident.longitude).toFixed(4)}`}
                    </p>

                    {/* ✅ FIXED LINE — NO MORE 56 YEARS AGO */}
                    <p className="text-xs text-gray-500 mt-1">
                      {formatTimeAgo(incident.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                No recent incidents
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
