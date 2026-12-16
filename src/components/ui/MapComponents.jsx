import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { Compass, X } from 'lucide-react';
import Button from './Button';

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

/**
 * Modal Input Titik Koordinat Manual (Bisa ketik atau paste dari Google Maps)
 */
export function CoordinateModal({ isOpen, latitude, longitude, onClose, onSave }) {
  const [latInput, setLatInput] = useState(latitude || '');
  const [lngInput, setLngInput] = useState(longitude || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setLatInput(String(latitude || ''));
      setLngInput(String(longitude || ''));
      setError('');
    }
  }, [isOpen, latitude, longitude]);

  if (!isOpen) return null;

  // Otomatis pisah jika user paste format "lat, lng" dari Google Maps ke kolom Latitude
  const handleLatChange = (value) => {
    setError('');
    if (value.includes(',')) {
      const [rawLat, rawLng] = value.split(',').map((v) => v.trim());
      setLatInput(rawLat || '');
      if (rawLng !== undefined) setLngInput(rawLng);
      return;
    }
    setLatInput(value);
  };

  const handleApply = () => {
    const parsedLat = parseFloat(latInput);
    const parsedLng = parseFloat(lngInput);

    if (
      Number.isNaN(parsedLat) ||
      Number.isNaN(parsedLng) ||
      parsedLat < -90 ||
      parsedLat > 90 ||
      parsedLng < -180 ||
      parsedLng > 180
    ) {
      setError('Masukkan angka Latitude (-90 s/d 90) dan Longitude (-180 s/d 180) yang valid.');
      return;
    }

    onSave(parsedLat.toFixed(5), parsedLng.toFixed(5));
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#FFFFFF',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '420px',
          padding: '24px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.18)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={20} color="var(--color-primary)" />
            <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
              Tentukan Titik Koordinat
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              color: 'var(--color-text-muted)',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
          Ketik koordinat atau tempel langsung dari Google Maps (contoh:{' '}
          <strong>-7.16025, 112.05068</strong>).
        </p>

        <div className="form-group">
          <label className="form-label">Latitude</label>
          <input
            type="text"
            className="form-control"
            placeholder="Contoh: -7.16025"
            value={latInput}
            onChange={(e) => handleLatChange(e.target.value)}
          />
        </div>

        <div className="form-group" style={{ marginBottom: error ? '10px' : '20px' }}>
          <label className="form-label">Longitude</label>
          <input
            type="text"
            className="form-control"
            placeholder="Contoh: 112.05068"
            value={lngInput}
            onChange={(e) => {
              setError('');
              setLngInput(e.target.value);
            }}
          />
        </div>

        {error && (
          <div
            style={{
              fontSize: '12px',
              color: 'var(--color-danger-text, #dc2626)',
              marginBottom: '16px',
            }}
          >
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button type="button" variant="grey" size="sm" onClick={onClose}>
            Batal
          </Button>
          <Button type="button" size="sm" onClick={handleApply}>
            Terapkan Titik
          </Button>
        </div>
      </div>
    </div>
  );
}