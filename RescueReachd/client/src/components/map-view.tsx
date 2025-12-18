import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import type { EmergencyService, Incident } from "@shared/schema";
import {
  MapPin,
  Phone,
  Navigation,
  Plus,
  AlertTriangle,
  Crosshair,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Location {
  latitude: number;
  longitude: number;
}

interface MapViewProps {
  userLocation: Location | null;
  onSOSActivation: () => void;
  onReportIncident: () => void;
}

export function MapView({ userLocation, onReportIncident }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const [selectedService, setSelectedService] =
    useState<EmergencyService | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(
    null,
  );

  // Fetch emergency services
  const {
    data: emergencyServices = [],
    isLoading: servicesLoading,
    error: servicesError,
  } = useQuery<EmergencyService[]>({
    queryKey: [
      "/api/emergency-services",
      userLocation?.latitude,
      userLocation?.longitude,
    ],
    queryFn: async () => {
      if (userLocation) {
        const res = await fetch(
          `/api/emergency-services?lat=${userLocation.latitude}&lon=${userLocation.longitude}&useReal=true`,
        );
        if (!res.ok) throw new Error("Failed to load services");
        return res.json();
      }
      const fallback = await fetch("/api/emergency-services");
      return fallback.json();
    },
    staleTime: 5 * 60 * 1000,
  });

  // Fetch active incidents
  const { data: incidents = [] } = useQuery<Incident[]>({
    queryKey: ["/api/incidents/active"],
  });

  // Haversine distance
  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ) => {
    const R = 6371; // km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  // Marker Icons
  const serviceIcon = (type: string) =>
    L.divIcon({
      html: `
        <div style="
          background:${type === "hospital" ? "#dc2626" : type === "police" ? "#2563eb" : "#ea580c"};
          color:white;
          width:38px;height:38px;
          border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          font-size:18px;font-weight:600;
          border:2px solid white;
          box-shadow:0 2px 8px rgba(0,0,0,0.3);
        ">
          ${type === "hospital" ? "🏥" : type === "police" ? "🚔" : "🚒"}
        </div>
      `,
      className: "custom-marker",
      iconSize: [38, 38],
      iconAnchor: [19, 38],
    });

  const incidentIcon = () =>
    L.divIcon({
      html: `
        <div style="
          background:#facc15;
          width:34px;height:34px;
          border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          border:2px solid #fff;
          animation:pulse 2s infinite;
        ">
          ⚠️
        </div>
      `,
      className: "incident-marker",
      iconSize: [34, 34],
      iconAnchor: [17, 34],
    });

  const userIcon = () =>
    L.divIcon({
      html: `
        <div style="
          background:#3b82f6;
          width:22px;height:22px;
          border-radius:50%;
          border:4px solid white;
          box-shadow:0 0 0 5px rgba(59,130,246,0.3);
          animation:pulse 2s infinite;
        "></div>
      `,
      className: "user-marker",
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });

  // Map controller component
  function MapController() {
    const map = useMap();
    useEffect(() => {
      mapRef.current = map;
    }, []);
    return null;
  }

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleDirections = (lat: number, lon: number) => {
    if (!userLocation) return;
    window.open(
      `https://www.google.com/maps/dir/${userLocation.latitude},${userLocation.longitude}/${lat},${lon}`,
      "_blank",
    );
  };

  const defaultCenter: [number, number] = [12.9205, 77.6867];
  const mapCenter: [number, number] = userLocation
    ? [userLocation.latitude, userLocation.longitude]
    : defaultCenter;

  return (
    <div className="relative h-96 lg:h-full">
      {/* Map */}
      <MapContainer center={mapCenter} zoom={13} className="w-full h-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <MapController />

        {/* User Position */}
        {userLocation && (
          <>
            <Circle
              center={[userLocation.latitude, userLocation.longitude]}
              radius={40}
              pathOptions={{
                color: "#3b82f6",
                fillColor: "#3b82f6",
                fillOpacity: 0.15,
                weight: 1,
              }}
            />
            <Marker
              position={[userLocation.latitude, userLocation.longitude]}
              icon={userIcon()}
            />
          </>
        )}

        {/* Emergency Services */}
        {emergencyServices.map((s) => (
          <Marker
            key={s.id}
            position={[+s.latitude, +s.longitude]}
            icon={serviceIcon(s.type)}
            eventHandlers={{
              click: () => {
                setSelectedIncident(null);
                setSelectedService(s);
              },
            }}
          />
        ))}

        {/* Incidents */}
        {incidents.map((i) => (
          <Marker
            key={i.id}
            position={[+i.latitude, +i.longitude]}
            icon={incidentIcon()}
            eventHandlers={{
              click: () => {
                setSelectedService(null);
                setSelectedIncident(i);
              },
            }}
          />
        ))}
      </MapContainer>

      {/* Loading UI */}
      {servicesLoading && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg flex items-center gap-3 z-[2000]">
          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent animate-spin rounded-full"></div>
          <span className="text-sm font-medium text-gray-700">
            Loading nearby services…
          </span>
        </div>
      )}

      {/* Error UI */}
      {servicesError && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-xl shadow-lg z-[2000]">
          ⚠ Failed to load real services. Showing fallback data.
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="absolute bottom-5 right-5 flex flex-col gap-4 z-[2000]">
        {userLocation && (
          <Button
            title="Go to my location"
            className="w-12 h-12 rounded-full bg-white border text-gray-600 shadow-xl hover:bg-gray-100"
            onClick={() => {
              mapRef.current?.setView(
                [userLocation.latitude, userLocation.longitude],
                16,
              );
            }}
          >
            <Crosshair className="h-5 w-5" />
          </Button>
        )}

        <Button
          onClick={onReportIncident}
          className="w-16 h-16 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700"
        >
          <Plus className="h-7 w-7" />
        </Button>
      </div>

      {/* Bottom Sheet — Emergency Service */}
      {selectedService && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl p-5 animate-slideup z-[3000]">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-lg">{selectedService.name}</h2>
            <Button
              variant="ghost"
              onClick={() => setSelectedService(null)}
              className="p-1"
            >
              <X />
            </Button>
          </div>

          <p className="text-sm text-gray-600 capitalize">
            {selectedService.type}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            {selectedService.address}
          </p>

          {userLocation && (
            <p className="mt-2 text-sm font-semibold text-gray-900">
              {calculateDistance(
                userLocation.latitude,
                userLocation.longitude,
                +selectedService.latitude,
                +selectedService.longitude,
              ).toFixed(1)}{" "}
              km away
            </p>
          )}

          <div className="flex gap-3 mt-4">
            <Button
              className="flex-1 bg-green-600 hover:bg-green-700"
              onClick={() => handleCall(selectedService.phone)}
            >
              <Phone className="h-4 w-4 mr-1" /> Call
            </Button>
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              onClick={() =>
                handleDirections(
                  +selectedService.latitude,
                  +selectedService.longitude,
                )
              }
            >
              <Navigation className="h-4 w-4 mr-1" /> Directions
            </Button>
          </div>
        </div>
      )}

      {/* Bottom Sheet — Incident */}
      {selectedIncident && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl p-5 animate-slideup z-[3000]">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-lg capitalize">
              {selectedIncident.type.replace("_", " ")} Emergency
            </h2>
            <Button
              variant="ghost"
              onClick={() => setSelectedIncident(null)}
              className="p-1"
            >
              <X />
            </Button>
          </div>

          <p className="text-sm text-gray-600">
            Severity:{" "}
            <span className="font-semibold capitalize">
              {selectedIncident.severity}
            </span>
          </p>

          <p className="text-sm text-gray-700 mt-2">
            {selectedIncident.address || "No address available"}
          </p>

          {selectedIncident.description && (
            <p className="text-sm text-gray-700 mt-1">
              {selectedIncident.description}
            </p>
          )}

          <p className="text-xs text-gray-500 mt-2 capitalize">
            Status: {selectedIncident.status.replace("_", " ")}
          </p>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.15); opacity: 0.7; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes slideup {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
          }
          .animate-slideup {
            animation: slideup 0.3s ease-out;
          }
        `}
      </style>
    </div>
  );
}
