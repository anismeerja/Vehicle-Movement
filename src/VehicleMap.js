import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import Controls from './Controls';

const INITIAL_CENTER = [17.385044, 78.486671];
const vehicleIcon = L.divIcon({
  html: '<span style="font-size:28px;color:#ef4444;">🚗</span>',
  iconSize: [28, 28]
});

function VehicleMap() {
  const [routeData, setRouteData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetch('/dummy-route.json')
      .then((res) => res.json())
      .then((data) =>
        setRouteData(
          data.map((p) => ({
            lat: p.latitude,
            lng: p.longitude,
            timestamp: p.timestamp
          }))
        )
      );
  }, []);

  useEffect(() => {
    if (isPlaying && routeData.length && currentIndex < routeData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((i) => i + 1);
      }, 2000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentIndex, routeData.length]);

  const currentPosition = routeData[currentIndex] || routeData[0];
  const fullRouteCoords = routeData.map((p) => [p.lat, p.lng]);
  const travelledRouteCoords = routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng]);

  return (
    <div style={{height: '100vh', width: '100vw', position: 'relative'}}>
      <MapContainer center={INITIAL_CENTER} zoom={17} style={{height: '100%', width: '100%'}}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {routeData.length > 0 && (
          <Polyline positions={fullRouteCoords} pathOptions={{ color: 'gray', weight: 4, opacity: 0.5 }} />
        )}
        {currentPosition && (
          <Polyline positions={travelledRouteCoords} pathOptions={{ color: 'red', weight: 6, opacity: 0.8 }} />
        )}
        {currentPosition && (
          <Marker position={[currentPosition.lat, currentPosition.lng]} icon={vehicleIcon} />
        )}
      </MapContainer>
      <Controls
        currentPosition={currentPosition}
        currentIndex={currentIndex}
        routeData={routeData}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        setCurrentIndex={setCurrentIndex}
      />
    </div>
  );
}

export default VehicleMap;
