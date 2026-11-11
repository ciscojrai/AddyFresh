import { useState, useCallback } from 'react';

export function useGlobeCamera() {
  const flyTo = useCallback((coords: { lat: number; lng: number; zoom: number }) => {
    // Dispatch custom event that the globe listener is expecting
    window.dispatchEvent(
      new CustomEvent('freshaddy:fly-camera', {
        detail: { lat: coords.lat, lng: coords.lng },
      })
    );
  }, []);

  return { flyTo };
}
