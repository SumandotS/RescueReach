import { useState, useEffect } from "react";
import { Link } from "wouter";

import { MapView } from "@/components/map-view";
import { EmergencyControlsPanel } from "@/components/emergency-controls-panel";
import { IncidentReportModal } from "@/components/incident-report-modal";
import { SosModal } from "@/components/sos-modal";
import { EmergencyServicesDashboard } from "@/components/emergency-services-dashboard";
import { NotificationToast } from "@/components/notification-toast";

import { useNotifications } from "@/hooks/use-notifications";
import { useGeolocation } from "@/hooks/use-geolocation";

import { Siren, MapPin, Menu, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmergencyLocator() {
  // UI State
  const [showReportModal, setShowReportModal] = useState(false);
  const [showSosModal, setShowSosModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Hooks
  const { location, error: locationError } = useGeolocation();
  const { notifications, showNotification, dismissNotification } =
    useNotifications();

  // Track online/offline state
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // ============================
  // EVENT HANDLERS
  // ============================

  const handleSOSActivation = () => {
    setShowSosModal(true);

    showNotification(
      "SOS Activated",
      "Nearby emergency services have been notified.",
      "emergency",
    );
  };

  const handleReportIncident = () => setShowReportModal(true);

  const handleIncidentReported = () => {
    setShowReportModal(false);
    showNotification(
      "Incident Reported",
      "Authorities have been notified.",
      "success",
    );
  };

  // ============================
  // RENDER
  // ============================

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* --------------------------
          HEADER
      --------------------------- */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b-2 border-red-600 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back-home">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>

            <div className="bg-red-600 p-2 rounded-xl shadow-md">
              <Siren className="text-white h-5 w-5" />
            </div>

            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              RescueReach
            </h1>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-gray-100 border shadow-sm">
              <div
                className={`
                  w-3 h-3 rounded-full 
                  ${isOnline ? "bg-green-500 animate-pulse" : "bg-red-500"} 
                `}
              />
              <span className="text-xs font-medium text-gray-700">
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>

            {/* Dashboard Toggle - Mobile */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setShowDashboard(!showDashboard)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* --------------------------
          MAIN LAYOUT
      --------------------------- */}
      <main className="flex-1 flex relative">
        {/* MAP VIEW */}
        <div className="flex-1 relative overflow-hidden">
          <MapView
            userLocation={location}
            onSOSActivation={handleSOSActivation}
            onReportIncident={handleReportIncident}
          />

          {/* Location Status Card */}
          <div className="absolute top-4 left-4 z-50">
            {/* Error */}
            {locationError ? (
              <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-xl shadow-lg max-w-sm backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-semibold">
                    Location Permission Needed
                  </span>
                </div>
                <p className="text-xs mt-1">
                  Enable device location to use emergency features.
                </p>
              </div>
            ) : location ? (
              // Location Active Card
              <div className="bg-blue-50/80 backdrop-blur-xl border border-blue-300 text-blue-800 px-4 py-3 rounded-xl shadow-md">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Live location active
                  </span>
                </div>
                <p className="text-xs mt-1">
                  {location.latitude.toFixed(4)},{" "}
                  {location.longitude.toFixed(4)}
                </p>
              </div>
            ) : (
              // Locating…
              <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-3 rounded-xl shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">
                    Detecting your location…
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --------------------------
            CONTROLS PANEL
        --------------------------- */}
        <EmergencyControlsPanel
          onSOSActivation={handleSOSActivation}
          onReportIncident={handleReportIncident}
          userLocation={location}
        />

        {/* --------------------------
            DASHBOARD (DESKTOP)
        --------------------------- */}
        <div
          className={`
            hidden lg:block
            transition-all duration-300 ease-out
            bg-white border-l shadow-xl
            ${showDashboard ? "lg:w-96" : "lg:w-0"}
            overflow-hidden
          `}
        >
          <EmergencyServicesDashboard />
        </div>
      </main>

      {/* --------------------------
          MODALS
      --------------------------- */}
      <IncidentReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onIncidentReported={handleIncidentReported}
        userLocation={location}
      />

      <SosModal
        isOpen={showSosModal}
        onClose={() => setShowSosModal(false)}
        userLocation={location}
      />

      {/* --------------------------
          FLOATING SOS BUTTON
      --------------------------- */}
      <button
        onClick={handleSOSActivation}
        className="
          fixed bottom-8 left-8 z-[1000]
          w-20 h-20 rounded-full
          bg-red-600 hover:bg-red-700
          text-white shadow-2xl
          emergency-pulse hover:scale-110
          transition-all duration-200
          flex flex-col items-center justify-center
          group
        "
      >
        <Siren className="h-8 w-8 mb-1 group-hover:animate-bounce" />
        <span className="text-xs font-bold">SOS</span>
      </button>

      {/* --------------------------
          NOTIFICATIONS
      --------------------------- */}
      {notifications.map((n) => (
        <NotificationToast
          key={n.id}
          notification={n}
          onDismiss={() => dismissNotification(n.id)}
        />
      ))}
    </div>
  );
}
