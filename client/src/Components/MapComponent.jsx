import { LocateFixed } from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export default function MapComponent() {
  const position = [6.5244, 3.7947];
  return (
    <div style={{ height: "400px", width: "100%" }}>
      <MapContainer
        center={position}
        style={{ height: "400px", width: "100%" }}
        zoom={12}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <div className="flex items-center justify-center">
            <Popup>
              Our Location
            </Popup>
          </div>
        </Marker>
      </MapContainer>
    </div>
  );
}
