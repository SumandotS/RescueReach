import { useState, useEffect } from "react";

interface Location {
  latitude: number;
  longitude: number;
}

interface GeolocationState {
  location: Location | null;
  error: string | null;
  loading: boolean;
}

// Default location: New Horizon College of Engineering, Bangalore
const DEFAULT_LOCATION: Location = {
  latitude: 12.9205,
  longitude: 77.6867,
};

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    location: DEFAULT_LOCATION,
    error: null,
    loading: true,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        location: DEFAULT_LOCATION,
        error: "Geolocation not supported. Using default location: New Horizon College of Engineering",
        loading: false,
      });
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      setState({
        location: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        },
        error: null,
        loading: false,
      });
    };

    const handleError = (error: GeolocationPositionError) => {
      let errorMessage = "Unknown error occurred";
      
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = "Using default location: New Horizon College of Engineering";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = "Using default location: New Horizon College of Engineering";
          break;
        case error.TIMEOUT:
          errorMessage = "Using default location: New Horizon College of Engineering";
          break;
      }

      // Use default location as fallback instead of null
      setState({
        location: DEFAULT_LOCATION,
        error: errorMessage,
        loading: false,
      });
    };

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000, // Increased to 10 seconds for better GPS accuracy
      maximumAge: 3000, // Allow cached position up to 3 seconds
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, options);

    // Watch position for real-time tracking (with slightly longer timeout for continuous accuracy)
    const watchOptions: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 1000, // Update at least every second
    };
    
    const watchId = navigator.geolocation.watchPosition(
      handleSuccess,
      handleError,
      watchOptions
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  return state;
}
