import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const LocationMarker = ({ onSelect }) => {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      onSelect(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    },
  });

  return position === null ? null : (
    <Marker position={position} />
  );
};

const LocationPicker = ({ onLocationSelect }) => {
  return (
    <MapContainer
      center={[18.5204, 73.8567]}
      zoom={13}
      style={{ height: '300px', width: '100%', marginBottom: '10px' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <LocationMarker onSelect={onLocationSelect} />
    </MapContainer>
  );
};

export default LocationPicker;

