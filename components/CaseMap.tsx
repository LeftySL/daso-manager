"use client"; // ΣΗΜΑΝΤΙΚΟ: Τρέχει μόνο στον browser

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- ΔΙΟΡΘΩΣΗ ΓΙΑ ΤΙΣ ΠΙΝΕΖΕΣ ---
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Εφαρμογή της διόρθωσης σε όλα τα Markers
L.Marker.prototype.options.icon = icon;

interface Props {
  lat: number;
  lng: number;
}

export default function CaseMap({ lat, lng }: Props) {
  return (
    <MapContainer 
      center={[lat, lng]} 
      zoom={13} 
      scrollWheelZoom={false} 
      style={{ height: "100%", width: "100%", borderRadius: "0.5rem", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]}>
        <Popup>
          Εδώ βρίσκεται το ακίνητο. <br /> Συντεταγμένες: {lat}, {lng}
        </Popup>
      </Marker>
    </MapContainer>
  );
}