import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';

// Perbaikan ikon marker default Leaflet di Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Titik pusat wilayah Desa Pohwates, Kec. Kepohbaru, Kab. Bojonegoro
const POHWATES_CENTER = [-7.16025, 112.05068];

// Helper internal untuk menangkap klik peta & update posisi kamera
function MapClickHandler({ lat, lng, onSelect }) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lng]);
  }, [lat, lng, map]);

  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat.toFixed(5), e.latlng.lng.toFixed(5));
    },
  });

  return null;
}

/**
 * Peta Pemilih Koordinat Interaktif (Daftar UMKM & Edit UMKM)
 */
export function LocationPickerMap({ latitude, longitude, onSelect }) {
  const lat = parseFloat(latitude) || POHWATES_CENTER[0];
  const lng = parseFloat(longitude) || POHWATES_CENTER[1];

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={15}
      style={{ width: '100%', height: '100%' }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler lat={lat} lng={lng} onSelect={onSelect} />
      <Marker
        position={[lat, lng]}
        draggable={true}
        eventHandlers={{
          dragend: (e) => {
            const pos = e.target.getLatLng();
            onSelect(pos.lat.toFixed(5), pos.lng.toFixed(5));
          },
        }}
      >
        <Popup>Klik peta atau geser pin untuk memilih lokasi usaha</Popup>
      </Marker>
    </MapContainer>
  );
}