import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Star, Info } from 'lucide-react';
import { Hotel } from '../services/hotelApi';

interface HotelMapProps {
  hotels: Hotel[];
  selectedHotel?: Hotel;
  onHotelSelect: (hotel: Hotel) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
}

interface MapMarker {
  hotel: Hotel;
  marker: google.maps.Marker;
  infoWindow: google.maps.InfoWindow;
}

const HotelMap: React.FC<HotelMapProps> = ({
  hotels,
  selectedHotel,
  onHotelSelect,
  center = { lat: 51.0447, lng: -114.0719 }, // Calgary downtown
  zoom = 12
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<MapMarker[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [showUserLocation, setShowUserLocation] = useState(false);

  // Initialize Google Maps
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const initMap = async () => {
      try {
        // Load Google Maps script
        await loadGoogleMapsScript();
        
        if (mapRef.current) {
          const map = new google.maps.Map(mapRef.current, {
            center,
            zoom,
            styles: getMapStyles(),
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
            zoomControl: true,
          });

          mapInstanceRef.current = map;
          setMapLoaded(true);

          // Add map click listener
          map.addListener('click', () => {
            // Close all info windows when clicking on map
            markersRef.current.forEach(({ infoWindow }) => {
              infoWindow.close();
            });
          });
        }
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    };

    initMap();
  }, [center, zoom]);

  // Update markers when hotels change
  useEffect(() => {
    if (!mapInstanceRef.current || !mapLoaded) return;

    // Clear existing markers
    clearMarkers();

    // Add new markers
    hotels.forEach(hotel => {
      addHotelMarker(hotel);
    });

    // Fit bounds to show all hotels
    if (hotels.length > 0) {
      fitMapToHotels();
    }
  }, [hotels, mapLoaded]);

  // Highlight selected hotel
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedHotel) return;

    // Center map on selected hotel
    mapInstanceRef.current.panTo({
      lat: selectedHotel.coordinates.lat,
      lng: selectedHotel.coordinates.lng
    });
    mapInstanceRef.current.setZoom(15);

    // Highlight the selected hotel marker
    const selectedMarker = markersRef.current.find(m => m.hotel.id === selectedHotel.id);
    if (selectedMarker) {
      selectedMarker.marker.setAnimation(google.maps.Animation.BOUNCE);
      selectedMarker.infoWindow.open(mapInstanceRef.current, selectedMarker.marker);
      
      // Stop animation after 2 seconds
      setTimeout(() => {
        selectedMarker.marker.setAnimation(null);
      }, 2000);
    }
  }, [selectedHotel]);

  const loadGoogleMapsScript = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.maps) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;
      
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google Maps'));
      
      document.head.appendChild(script);
    });
  };

  const addHotelMarker = (hotel: Hotel) => {
    if (!mapInstanceRef.current) return;

    const marker = new google.maps.Marker({
      position: {
        lat: hotel.coordinates.lat,
        lng: hotel.coordinates.lng
      },
      map: mapInstanceRef.current,
      title: hotel.name,
      icon: {
        url: getMarkerIcon(hotel.category),
        scaledSize: new google.maps.Size(32, 32),
        anchor: new google.maps.Point(16, 32)
      },
      animation: google.maps.Animation.DROP
    });

    const infoWindow = new google.maps.InfoWindow({
      content: createInfoWindowContent(hotel)
    });

    marker.addListener('click', () => {
      // Close all other info windows
      markersRef.current.forEach(({ infoWindow: otherInfoWindow }) => {
        otherInfoWindow.close();
      });

      // Open this info window
      infoWindow.open(mapInstanceRef.current, marker);
      onHotelSelect(hotel);
    });

    markersRef.current.push({ hotel, marker, infoWindow });
  };

  const createInfoWindowContent = (hotel: Hotel): string => {
    return `
      <div class="hotel-info-window" style="min-width: 250px; padding: 8px;">
        <div style="display: flex; align-items: center; margin-bottom: 8px;">
          <img src="${hotel.image}" alt="${hotel.name}" style="width: 60px; height: 40px; object-fit: cover; border-radius: 4px; margin-right: 12px;">
          <div>
            <h3 style="margin: 0; font-size: 14px; font-weight: bold; color: #1f2937;">${hotel.name}</h3>
            <div style="display: flex; align-items: center; margin-top: 4px;">
              <span style="color: #fbbf24;">★</span>
              <span style="font-size: 12px; color: #6b7280; margin-left: 4px;">${hotel.rating} (${hotel.reviewCount})</span>
            </div>
          </div>
        </div>
        <div style="margin-bottom: 8px;">
          <div style="font-size: 18px; font-weight: bold; color: #2563eb;">CAD $${hotel.price}</div>
          <div style="font-size: 12px; color: #6b7280;">per night</div>
        </div>
        <div style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">
          <div>📍 ${hotel.location}</div>
          <div>🏷️ ${hotel.category}</div>
        </div>
        <button onclick="window.selectHotel('${hotel.id}')" style="width: 100%; padding: 8px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">
          View Details
        </button>
      </div>
    `;
  };

  const getMarkerIcon = (category: string): string => {
    const iconColors: Record<string, string> = {
      'Ultra Budget': '#ef4444', // Red
      'Budget': '#f97316',       // Orange
      'Mid-Range Budget': '#eab308', // Yellow
      'Extended Stay': '#22c55e'     // Green
    };

    const color = iconColors[category] || '#6b7280';
    
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="14" fill="${color}" stroke="white" stroke-width="2"/>
        <path d="M16 8L18.5 12.5L23 13.5L19.5 17L20.5 21.5L16 19L11.5 21.5L12.5 17L9 13.5L13.5 12.5L16 8Z" fill="white"/>
      </svg>
    `)}`;
  };

  const clearMarkers = () => {
    markersRef.current.forEach(({ marker, infoWindow }) => {
      marker.setMap(null);
      infoWindow.close();
    });
    markersRef.current = [];
  };

  const fitMapToHotels = () => {
    if (!mapInstanceRef.current || hotels.length === 0) return;

    const bounds = new google.maps.LatLngBounds();
    
    hotels.forEach(hotel => {
      bounds.extend({
        lat: hotel.coordinates.lat,
        lng: hotel.coordinates.lng
      });
    });

    mapInstanceRef.current.fitBounds(bounds);
    
    // Add some padding
    const listener = google.maps.event.addListener(mapInstanceRef.current, 'bounds_changed', () => {
      if (mapInstanceRef.current) {
        const currentZoom = mapInstanceRef.current.getZoom();
        if (currentZoom && currentZoom > 15) {
          mapInstanceRef.current.setZoom(15);
        }
      }
      google.maps.event.removeListener(listener);
    });
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          setShowUserLocation(true);

          if (mapInstanceRef.current) {
            mapInstanceRef.current.panTo({ lat: latitude, lng: longitude });
            mapInstanceRef.current.setZoom(14);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const getMapStyles = () => {
    return [
      {
        featureType: 'poi.business',
        elementType: 'labels',
        stylers: [{ visibility: 'off' }]
      },
      {
        featureType: 'transit',
        elementType: 'labels.icon',
        stylers: [{ visibility: 'off' }]
      }
    ];
  };

  // Add global function for info window button
  useEffect(() => {
    (window as any).selectHotel = (hotelId: string) => {
      const hotel = hotels.find(h => h.id === hotelId);
      if (hotel) {
        onHotelSelect(hotel);
      }
    };

    return () => {
      delete (window as any).selectHotel;
    };
  }, [hotels, onHotelSelect]);

  return (
    <div className="relative">
      {/* Map Container */}
      <div 
        ref={mapRef} 
        className="w-full h-96 md:h-[500px] rounded-lg shadow-lg"
        style={{ minHeight: '400px' }}
      />
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 space-y-2">
        <button
          onClick={getUserLocation}
          className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Get my location"
        >
          <Navigation className="w-5 h-5 text-blue-600" />
        </button>
        
        <button
          onClick={fitMapToHotels}
          className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Show all hotels"
        >
          <MapPin className="w-5 h-5 text-blue-600" />
        </button>
      </div>

      {/* User Location Marker */}
      {showUserLocation && userLocation && (
        <div className="absolute top-4 left-4 bg-blue-100 border border-blue-300 rounded-lg px-3 py-2 text-sm text-blue-800">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span>You are here</span>
          </div>
        </div>
      )}

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3">
        <div className="text-sm font-medium text-gray-700 mb-2">Hotel Categories</div>
        <div className="space-y-1">
          {['Ultra Budget', 'Budget', 'Mid-Range Budget', 'Extended Stay'].map(category => (
            <div key={category} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getMarkerIcon(category).includes('ef4444') ? '#ef4444' : 
                         getMarkerIcon(category).includes('f97316') ? '#f97316' :
                         getMarkerIcon(category).includes('eab308') ? '#eab308' : '#22c55e' }}
              ></div>
              <span className="text-xs text-gray-600">{category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {!mapLoaded && (
        <div className="absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelMap;
