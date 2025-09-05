"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { requests, volunteers } from "../data/locations";

const Map: React.FC = () => {
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
      iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    });
  }, []);

  return (
    <MapContainer center={[27.700769, 85.30014]} zoom={15} className="h-full w-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
      />

      {volunteers.map((v) => (
        <Marker key={v.id} position={[v.lat, v.lng]}>
          <Popup>
            <div className="font-bold">{v.name}</div>
            <div>Skill: {v.skill}</div>
          </Popup>
        </Marker>
      ))}

      {requests.map((r) => (
        <Marker key={r.id} position={[r.lat, r.lng]}>
          <Popup>
            <div className="font-bold">{r.name}</div>
            <div>Category: {r.category}</div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;