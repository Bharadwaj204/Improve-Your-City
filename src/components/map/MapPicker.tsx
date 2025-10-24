"use client";

import { useState } from 'react';
import { Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

interface MapPickerProps {
  center: { lat: number, lng: number };
  onLocationChange: (location: { lat: number, lng: number }) => void;
}

export default function MapPicker({ center, onLocationChange }: MapPickerProps) {
  const [markerPos, setMarkerPos] = useState(center);

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.detail.latLng) {
      const newPos = { lat: event.detail.latLng.lat, lng: event.detail.latLng.lng };
      setMarkerPos(newPos);
      onLocationChange(newPos);
    }
  };

  return (
    <Map
      style={{ width: '100%', height: '100%' }}
      defaultCenter={center}
      defaultZoom={12}
      gestureHandling={'greedy'}
      disableDefaultUI={true}
      mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'}
      onClick={handleMapClick}
    >
      <AdvancedMarker position={markerPos}>
        <Pin 
            background={'#FFAB40'} 
            borderColor={'#3F51B5'} 
            glyphColor={'#3F51B5'}
        />
      </AdvancedMarker>
    </Map>
  );
}
