"use client";

import { useState, useRef, useEffect } from 'react';
import { Map, AdvancedMarker, Pin, useMap, useApiIsLoaded } from '@vis.gl/react-google-maps';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LocateFixed, Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface LocationSearchProps {
  initialCenter: { lat: number; lng: number };
  onLocationChange: (location: { lat: number; lng: number }) => void;
}

export default function LocationSearch({ initialCenter, onLocationChange }: LocationSearchProps) {
  const [markerPos, setMarkerPos] = useState(initialCenter);
  const [inputValue, setInputValue] = useState('');
  const [isGeocoding, setIsGeocoding] = useState(false);
  const map = useMap();
  const apiIsLoaded = useApiIsLoaded();
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  useEffect(() => {
    if (apiIsLoaded && inputRef.current && !autocompleteRef.current) {
      autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
        fields: ["geometry", "name"],
      });
      autocompleteRef.current.addListener('place_changed', () => {
        const place = autocompleteRef.current?.getPlace();
        if (place?.geometry?.location) {
          const newPos = {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          };
          updateLocation(newPos, true);
        }
      });
    }
  }, [apiIsLoaded]);

  const updateLocation = (newPos: { lat: number, lng: number }, panTo = false) => {
    setMarkerPos(newPos);
    onLocationChange(newPos);
    if (panTo && map) {
      map.panTo(newPos);
      map.setZoom(15);
    }
  };

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.detail.latLng) {
      const newPos = { lat: event.detail.latLng.lat, lng: event.detail.latLng.lng };
      updateLocation(newPos);
    }
  };

  const handleUseMyLocation = () => {
    setIsGeocoding(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          updateLocation(newPos, true);
          setIsGeocoding(false);
          toast({ title: "Location found!" });
        },
        (error) => {
          setIsGeocoding(false);
          toast({ variant: 'destructive', title: "Geolocation Error", description: error.message });
        }
      );
    } else {
      setIsGeocoding(false);
      toast({ variant: 'destructive', title: "Geolocation not supported" });
    }
  };

  return (
    <div className="space-y-4">
        <div className="flex gap-2">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    ref={inputRef}
                    type="text"
                    placeholder="Search for a location..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="pl-10"
                    disabled={!apiIsLoaded || isGeocoding}
                />
            </div>
            <Button type="button" variant="outline" onClick={handleUseMyLocation} disabled={isGeocoding}>
                {isGeocoding ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <LocateFixed className="h-4 w-4" />
                )}
                <span className="ml-2 hidden sm:inline">Use My Location</span>
            </Button>
        </div>
      <div className="h-[400px] w-full rounded-md overflow-hidden border">
        <Map
          center={markerPos}
          zoom={12}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'}
          onClick={handleMapClick}
          onCenterChanged={(e) => {
            if (e.detail.center) {
                // To prevent infinite loops or unwanted panning, we don't automatically update location on center change.
                // The user explicitly clicks or searches.
            }
          }}
        >
          <AdvancedMarker position={markerPos}>
            <Pin background={'#FFAB40'} borderColor={'#3F51B5'} glyphColor={'#3F51B5'} />
          </AdvancedMarker>
        </Map>
      </div>
    </div>
  );
}
