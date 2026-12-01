import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Camera,
  Store,
  Shapes,
  User,
  MessageSquare,
  MapPin,
  Crosshair,
  Compass,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { DUSUN_LIST } from '../../data/mockData';
import { sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/StateFeedback';
import { LocationPickerMap } from '../../components/ui/MapComponents';

export default function EditUmkmPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { umkmList, categories, updateUmkm } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const isAdmin = user?.role === 'admin';
  const target = umkmList.find((item) => Number(item.id) === Number(id));

  const [form, setForm] = useState({
    namaUsaha: target?.namaUsaha || '',
    pemilik: target?.pemilik || '',
    kategori: target?.kategori || '',
    deskripsi: target?.deskripsi || '',
    nomorWa: target?.nomorWa || '',
    dusun: target?.dusun || '',
    alamatLengkap: target?.alamatLengkap || '',
    latitude: target?.latitude || '-7.16025',
    longitude: target?.longitude || '112.05068',
    fotoUrl: target?.fotoUrl || '',
    agreed: true,
  });

  if (!target) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <EmptyState title="Data UMKM tidak ditemukan" />
      </div>
    );
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({ ...prev, fotoUrl: URL.createObjectURL(file) }));
    showToast('Foto baru berhasil dipilih.');
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast('Browser tidak mendukung geolokasi.', 'error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          latitude: pos.coords.latitude.toFixed(5),
          longitude: pos.coords.longitude.toFixed(5),
        }));
        showToast('Titik koordinat GPS berhasil diperbarui!');
      },
      () => {
        showToast('Izin lokasi ditolak, silakan klik langsung pada peta.', 'error');
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAdmin && !form.pemilik.trim()) {
      showToast('Nama Pemilik Usaha wajib diisi.', 'error');
      return;
    }
    if (!form.agreed) {
      showToast('Centang pernyataan kebenaran data terlebih dahulu.', 'error');
      return;
    }

    updateUmkm(target.id, {
      namaUsaha: sanitizeInput(form.namaUsaha),
      pemilik: isAdmin ? sanitizeInput(form.pemilik) : target.pemilik,
      kategori: form.kategori,
      deskripsi: sanitizeInput(form.deskripsi),
      nomorWa: sanitizeInput(form.nomorWa),
      dusun: form.dusun,
      alamatLengkap: sanitizeInput(form.alamatLengkap),
      latitude: form.latitude,
      longitude: form.longitude,
      fotoUrl: form.fotoUrl,
    });

    showToast('Perubahan data UMKM berhasil disimpan!');
    navigate(-1);
  };

  const stepBadgeStyle = {
    width: 30,
    height: 30,
    borderRadius: '50%',
    background: 'var(--color-primary)',
    color: '#FFFFFF',
    display: 'inline-grid',
    placeItems: 'center',
    fontSize: '14px',
    fontWeight: 700,
  };

  return (
    <div className="container" style={{ maxWidth: '880px', paddingTop: '42px', paddingBottom: '64px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 800, marginBottom: '30px' }}>
        Edit UMKM
      </h1>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Foto Usaha */}
        <div className="card" style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <span style={stepBadgeStyle}>1</span>
            <h2 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Foto Usaha
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                Foto Utama Saat Ini:
              </div>
              <div
                style={{
                  height: '165px',
                  borderRadius: '12px',
                  background: 'var(--color-bg-input)',
                  overflow: 'hidden',
                  marginBottom: '8px',
                }}
              >
                {form.fotoUrl && (
                  <img
                    src={form.fotoUrl}
                    alt={form.namaUsaha}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                <span>foto_umkm.jpg</span>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, fotoUrl: '' })}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-danger-text)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                Ganti / Unggah Foto Tambahan:
              </div>
              <label
                style={{
                  height: '165px',
                  borderRadius: '12px',
                  background: 'var(--color-bg-input)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: '16px',
                  textAlign: 'center',
                }}
              >
                <Camera size={28} color="var(--color-primary)" style={{ marginBottom: '8px' }} />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>
                  Pilih Berkas atau Seret ke Sini
                </span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  Format JPG/PNG, maksimal 5MB
                </span>
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>
        </div>

        {/* Step 2: Identitas Usaha */}
        <div className="card" style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <span style={stepBadgeStyle}>2</span>
            <h2 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Identitas Usaha
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
            <Input
              label="Nama Usaha"
              tinted
              icon={<Store size={18} />}
              value={form.namaUsaha}
              onChange={(e) => setForm({ ...form, namaUsaha: e.target.value })}
            />

            <div className="form-group">
              <label className="form-label">Kategori Usaha</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Shapes size={18} />
                </span>
                <select
                  className="form-control tinted with-icon"
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.nama}>
                      {cat.nama}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Field Nama Pemilik Usaha khusus untuk Admin */}
          {isAdmin && (
            <Input
              label="Nama Pemilik Usaha"
              placeholder="Masukkan Nama Pemilik Usaha"
              tinted
              icon={<User size={18} />}
              value={form.pemilik}
              onChange={(e) => setForm({ ...form, pemilik: e.target.value })}
            />
          )}

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Deskripsi Usaha</label>
            <textarea
              rows={4}
              className="form-control tinted"
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            />
          </div>
        </div>

        {/* Step 3: Kontak & Lokasi */}
        <div className="card" style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <span style={stepBadgeStyle}>3</span>
            <h2 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Kontak &amp; Lokasi
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
            <Input
              label="Nomor WhatsApp Usaha"
              tinted
              icon={<MessageSquare size={18} />}
              value={form.nomorWa}
              onChange={(e) => setForm({ ...form, nomorWa: e.target.value })}
            />

            <div className="form-group">
              <label className="form-label">Wilayah Dusun Desa</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <MapPin size={18} />
                </span>
                <select
                  className="form-control tinted with-icon"
                  value={form.dusun}
                  onChange={(e) => setForm({ ...form, dusun: e.target.value })}
                >
                  {DUSUN_LIST.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Alamat Lengkap Usaha</label>
            <textarea
              rows={3}
              className="form-control tinted"
              value={form.alamatLengkap}
              onChange={(e) => setForm({ ...form, alamatLengkap: e.target.value })}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            <span className="form-label">Titik Koordinat Peta GPS (Klik peta / geser pin)</span>
            <button
              type="button"
              onClick={handleGetCurrentLocation}
              style={{
                background: 'none',
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Crosshair size={16} /> Perbarui Titik Koordinat
            </button>
          </div>

          <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', height: '280px' }}>
            <LocationPickerMap
              latitude={form.latitude}
              longitude={form.longitude}
              onSelect={(lat, lng) =>
                setForm((prev) => ({ ...prev, latitude: lat, longitude: lng }))
              }
            />
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '14px',
                right: '14px',
                zIndex: 1000,
                background: '#FFFFFF',
                borderRadius: '10px',
                padding: '8px 14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <Compass size={16} color="var(--color-primary)" />
                <span>
                  {form.latitude}, {form.longitude}
                </span>
              </div>
              <Button type="button" size="sm" onClick={handleGetCurrentLocation}>
                Tentukan Titik Koordinat
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="card">
          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              fontSize: '13px',
              cursor: 'pointer',
              marginBottom: '18px',
            }}
          >
            <input
              type="checkbox"
              checked={form.agreed}
              onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
              style={{ marginTop: '3px', width: 16, height: 16 }}
            />
            <span>
              Saya menyatakan bahwa data usaha yang didaftarkan adalah benar dan merupakan usaha
              milik warga <strong>Desa Pohwates</strong> yang siap diverifikasi oleh admin.
            </span>
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Button type="button" variant="grey" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} /> Batal
            </Button>
            <Button type="submit">
              <CheckCircle2 size={16} /> Simpan Perubahan UMKM
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}