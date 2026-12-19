import React, { useState, useEffect } from 'react';
import { MapPin, Search } from 'lucide-react';

const LocationPicker = ({ onLocationSelect }) => {
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    // Initialize map
    const initMap = () => {
      const defaultLocation = { lat: 7.5, lng: 7.5 }; // Default center (adjust as needed)
      
      const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
        zoom: 12,
        center: defaultLocation,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });
      
      setMap(mapInstance);
      
      // Add click listener to map
      mapInstance.addListener('click', (event) => {
        placeMarker(event.latLng, mapInstance);
      });
    };
    
    // Load Google Maps API if not already loaded
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, []);

  const placeMarker = (location, mapInstance) => {
    // Remove existing marker
    if (marker) {
      marker.setMap(null);
    }
    
    // Create new marker
    const newMarker = new window.google.maps.Marker({
      position: location,
      map: mapInstance,
    });
    
    setMarker(newMarker);
    setSelectedLocation({
      coordinates: {
        lat: location.lat(),
        lng: location.lng()
      }
    });
    
    // Reverse geocode to get address
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location }, (results, status) => {
      if (status === 'OK' && results[0]) {
        setSelectedLocation(prev => ({
          ...prev,
          address: results[0].formatted_address
        }));
      }
    });
  };

  const handleSearch = () => {
    if (!searchQuery || !map) return;
    
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: searchQuery }, (results, status) => {
      if (status === 'OK' && results[0]) {
        const location = results[0].geometry.location;
        map.setCenter(location);
        map.setZoom(15);
        placeMarker(location, map);
      }
    });
  };

  const handleConfirm = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation);
    }
  };

  return (
    <div className="h-[70vh] flex flex-col">
      {/* Search Bar */}
      <div className="p-4 border-b">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for a location..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </div>
      </div>
      
      {/* Map */}
      <div id="map" className="flex-1"></div>
      
      {/* Selected Location Info */}
      {selectedLocation && (
        <div className="p-4 border-t">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium flex items-center">
                <MapPin className="mr-2" size={16} />
                {selectedLocation.address || 'Selected Location'}
              </p>
              <p className="text-sm text-gray-600">
                Lat: {selectedLocation.coordinates.lat.toFixed(6)}, 
                Lng: {selectedLocation.coordinates.lng.toFixed(6)}
              </p>
            </div>
            <button
              onClick={handleConfirm}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Confirm Location
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationPicker;