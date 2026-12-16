import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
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
const POHWATES_CENTER = [-7.17173, 112.0543];

// Koordinat poligon batas wilayah Desa Pohwates sesuai batas Google Maps
// (Utara: Jl. Raya Baureno -> Timur: lekukan persawahan -> Selatan: Jl. Raya Wirosobo -> Barat: Sungai Gandong & Jl. Imam Bonjol)
const POHWATES_BOUNDARY = [
  // Sisi Utara (sepanjang Jl. Raya Baureno dari Barat Laut ke Timur Laut)
  [-7.16036, 112.05060], // Sudut Barat Laut (dekat Indomaret Raya Pohwates / Jl. Raya Baureno)
  [-7.15957, 112.05146],
  [-7.15824, 112.05368],
  [-7.15786, 112.05521], // Ujung Timur Laut (Jl. Raya Baureno)

  // Sisi Timur (Utara ke Tengah)
  [-7.15917, 112.05587],
  [-7.15901, 112.05653],
  [-7.16189, 112.05755],
  [-7.16386, 112.05805],
  [-7.16539, 112.05872], // Sudut lancip timur bagian utara
  [-7.16560, 112.05864],
  [-7.16569, 112.05807],
  [-7.16708, 112.05789],
  [-7.16750, 112.05769],
  [-7.16728, 112.05678],
  [-7.16759, 112.05639],
  [-7.16820, 112.05609],
  [-7.16986, 112.05590],
  [-7.16998, 112.05581],
  [-7.16993, 112.05556],
  [-7.17023, 112.05514],
  [-7.17126, 112.05472],
  [-7.17252, 112.05441], // Lekukan dalam sisi timur (dekat Jl. Imam Bonjol)
  [-7.17269, 112.05449],
  [-7.17299, 112.05507],
  [-7.17320, 112.05630],
  [-7.17341, 112.05654],
  [-7.17367, 112.05720], // Tonjolan timur bagian tengah-selatan
  [-7.17399, 112.05727],
  [-7.17416, 112.05722],
  [-7.17450, 112.05670],
  [-7.17468, 112.05663],
  [-7.17502, 112.05662],
  [-7.17526, 112.05680],
  [-7.17545, 112.05674],
  [-7.17603, 112.05615],
  [-7.17637, 112.05618],
  [-7.17799, 112.05498], // Lekukan masuk sisi tenggara
  [-7.17903, 112.05553],
  [-7.18004, 112.05489],
  [-7.18160, 112.05426],
  [-7.18197, 112.05429],
  [-7.18329, 112.05397],
  [-7.18393, 112.05410],
  [-7.18494, 112.05398],

  // Sisi Selatan (melintasi Jl. Raya Wirosobo)
  [-7.18558, 112.05331], // Sudut Tenggara (Dusun Wirosobo)
  [-7.18560, 112.05308],
  [-7.18540, 112.05245],
  [-7.18532, 112.05143], // Perpotongan Jl. Raya Wirosobo
  [-7.18548, 112.05003], // Sudut Barat Daya
  [-7.18512, 112.04987],

  // Sisi Barat (mengikuti Sungai Gandong & Jl. Imam Bonjol ke Utara)
  [-7.18393, 112.05055],
  [-7.18197, 112.05100],
  [-7.18060, 112.05114],
  [-7.17955, 112.05173],
  [-7.17857, 112.05195], // Sisi Barat (Sungai Gandong)
  [-7.17610, 112.05165],
  [-7.17321, 112.05174],
  [-7.17236, 112.05183],
  [-7.17177, 112.05212],
  [-7.17125, 112.05217],
  [-7.17079, 112.05237], // Lengkungan barat dekat Jl. Imam Bonjol
  [-7.16953, 112.05183],
  [-7.16867, 112.05178],
  [-7.16738, 112.05219],
  [-7.16547, 112.05241],
  [-7.16517, 112.05231],
  [-7.16486, 112.05189], // Lekukan kecil barat laut Jl. Imam Bonjol
  [-7.16453, 112.05185],
  [-7.16406, 112.05198],
];

// Koordinat 4 Dusun Desa Pohwates dari Utara ke Selatan sepanjang Jl. Imam Bonjol
export const DUSUN_COORDINATES = {
  Pohwates: [-7.1630, 112.0538],
  Kenting: [-7.1695, 112.0536],
  Clingur: [-7.1755, 112.0535],
  Wirosobo: [-7.1818, 112.0522],
};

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

// Helper untuk menyesuaikan tampilan penuh Desa Pohwates atau fokus ke Dusun terpilih
function FlyToDusun({ selectedDusun }) {
  const map = useMap();

  useEffect(() => {
    if (selectedDusun && DUSUN_COORDINATES[selectedDusun]) {
      map.flyTo(DUSUN_COORDINATES[selectedDusun], 16, { duration: 0.8 });
    } else {
      map.fitBounds(POHWATES_BOUNDARY, { padding: [24, 24] });
    }
  }, [selectedDusun, map]);

  return null;
}

/**
 * Peta Interaktif Lingkup Wilayah Desa Pohwates (Halaman Beranda)
 */
export function PohwatesAreaMap({ selectedDusun = '', umkmList = [] }) {
  const activeCoord = selectedDusun ? DUSUN_COORDINATES[selectedDusun] : null;
  const umkmCount = selectedDusun
    ? umkmList.filter((u) => u.dusun === selectedDusun).length
    : umkmList.length;

  return (
    <MapContainer
      center={POHWATES_CENTER}
      zoom={14}
      scrollWheelZoom={false}
      style={{ width: '100%', height: '100%', minHeight: '360px', borderRadius: '16px' }}
    >
      <TileLayer
        attribution="&copy; Google Maps"
        url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
      />

      <FlyToDusun selectedDusun={selectedDusun} />

      <Polygon
        positions={POHWATES_BOUNDARY}
        pathOptions={{
          color: '#1b5e20',
          weight: 2.5,
          dashArray: '6, 6',
          fillColor: '#4caf50',
          fillOpacity: 0.22,
        }}
      >
        <Popup>
          <strong>Desa Pohwates</strong>
          <br />
          Kec. Kepohbaru, Kab. Bojonegoro
          <br />
          Total: {umkmList.length} UMKM terdaftar
        </Popup>
      </Polygon>

      {activeCoord && (
        <Marker position={activeCoord}>
          <Popup>
            <strong>Dusun {selectedDusun}</strong>
            <br />
            {umkmCount} UMKM terdaftar
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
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
          <strong>-7.17220, 112.05180</strong>).
        </p>

        <div className="form-group">
          <label className="form-label">Latitude</label>
          <input
            type="text"
            className="form-control"
            placeholder="Contoh: -7.17220"
            value={latInput}
            onChange={(e) => handleLatChange(e.target.value)}
          />
        </div>

        <div className="form-group" style={{ marginBottom: error ? '10px' : '20px' }}>
          <label className="form-label">Longitude</label>
          <input
            type="text"
            className="form-control"
            placeholder="Contoh: 112.05180"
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