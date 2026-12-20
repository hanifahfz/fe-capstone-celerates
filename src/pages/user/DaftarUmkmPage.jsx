import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import {
  Camera,
  Upload,
  Store,
  Shapes,
  User,
  MessageSquare,
  MapPin,
  Crosshair,
  Compass,
  ArrowLeft,
  CheckCircle2,
  Crop,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { DUSUN_LIST } from '../../data/mockData';
import { isValidPhone, sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { LocationPickerMap, CoordinateModal } from '../../components/ui/MapComponents';
import ImageCropModal from '../../components/ui/ImageCropModal';
import ProductFormSection from '../../components/umkm/ProductFormSection';

export default function DaftarUmkmPage() {
  const { user } = useAuth();
  const { categories, myUmkm, addUmkm } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const isAdmin = user?.role === 'admin';
  const alreadyHasUmkm = !isAdmin && Boolean(myUmkm);

  const [selectedFile, setSelectedFile] = useState(null);
  const [rawFotoSource, setRawFotoSource] = useState(null);
  const [cropModal, setCropModal] = useState({
    isOpen: false,
    src: '',
    fileName: '',
    mimeType: 'image/jpeg',
  });
  const [products, setProducts] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [isCoordModalOpen, setIsCoordModalOpen] = useState(false);

  const [form, setForm] = useState({
    namaUsaha: '',
    pemilik: '',
    categoryId: '',
    deskripsi: '',
    nomorWa: '',
    dusun: '',
    alamatLengkap: '',
    latitude: '-7.16025',
    longitude: '112.05068',
    fotoUrl: '',
    agreed: false,
  });

  if (alreadyHasUmkm) {
    return <Navigate to="/umkm-saya" replace />;
  }

  const openCropForFile = (file) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      showToast('Format foto usaha harus JPG atau PNG.', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran berkas maksimal 5MB.', 'error');
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setCropModal({
      isOpen: true,
      src: objectUrl,
      fileName: file.name,
      mimeType: file.type,
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    openCropForFile(file);
  };

  const handleDropFile = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    openCropForFile(file);
  };

  const handleOpenRecrop = () => {
    if (rawFotoSource?.src) {
      setCropModal({
        isOpen: true,
        src: rawFotoSource.src,
        fileName: rawFotoSource.fileName,
        mimeType: rawFotoSource.mimeType,
      });
    } else if (form.fotoUrl) {
      setCropModal({
        isOpen: true,
        src: form.fotoUrl,
        fileName: selectedFile?.name || 'foto_umkm.jpg',
        mimeType: selectedFile?.type || 'image/jpeg',
      });
    }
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
        showToast('Titik koordinat GPS saat ini berhasil diambil!');
      },
      () => {
        showToast('Izin lokasi ditolak, silakan klik langsung pada peta.', 'error');
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.namaUsaha.trim() || !form.categoryId || !form.deskripsi.trim()) {
      showToast('Lengkapi Identitas Usaha terlebih dahulu.', 'error');
      return;
    }
    if (isAdmin && !form.pemilik.trim()) {
      showToast('Nama Pemilik Usaha wajib diisi.', 'error');
      return;
    }
    if (!isValidPhone(form.nomorWa) || !form.dusun || !form.alamatLengkap.trim()) {
      showToast('Lengkapi Kontak & Lokasi Usaha dengan benar.', 'error');
      return;
    }

    for (let i = 0; i < products.length; i += 1) {
      if (!products[i].nama.trim()) {
        showToast(
          `Nama produk pada Produk #${i + 1} wajib diisi (atau hapus jika tidak diperlukan).`,
          'error'
        );
        return;
      }
    }

    if (!form.agreed) {
      showToast('Silakan centang pernyataan kebenaran data terlebih dahulu.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('category_id', form.categoryId);
      formData.append('nama_usaha', sanitizeInput(form.namaUsaha));
      formData.append(
        'nama_pemilik',
        isAdmin ? sanitizeInput(form.pemilik) : sanitizeInput(user?.nama || '')
      );
      formData.append('deskripsi', sanitizeInput(form.deskripsi));
      formData.append('nomor_wa', sanitizeInput(form.nomorWa));
      formData.append('dusun', form.dusun);
      formData.append('alamat_lengkap', sanitizeInput(form.alamatLengkap));
      formData.append('latitude', form.latitude);
      formData.append('longitude', form.longitude);

      if (selectedFile) {
        formData.append('foto', selectedFile);
      }

      const productsPayload = products.map((item, idx) => {
        const fileKey = item.file ? `product_foto_${idx}` : null;
        if (item.file && fileKey) {
          formData.append(fileKey, item.file);
        }
        return {
          nama: sanitizeInput(item.nama),
          harga: Number(String(item.harga || '').replace(/\D/g, '')) || 0,
          satuan: sanitizeInput(item.satuan || ''),
          deskripsi: sanitizeInput(item.deskripsi || ''),
          foto_url: item.file ? null : item.rawFotoUrl || null,
          file_key: fileKey,
        };
      });

      formData.append('products', JSON.stringify(productsPayload));

      await addUmkm(formData);

      showToast(
        isAdmin
          ? 'Data UMKM berhasil ditambahkan dan langsung Aktif!'
          : 'UMKM berhasil didaftarkan dan menunggu verifikasi admin!'
      );
      navigate(isAdmin ? '/admin/dashboard' : '/umkm-saya');
    } catch (err) {
      showToast(err.message || 'Gagal mendaftarkan UMKM.', 'error');
    } finally {
      setSubmitting(false);
    }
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
    flexShrink: 0,
  };

  return (
    <div className="container" style={{ maxWidth: '880px', paddingTop: '36px', paddingBottom: '64px' }}>
      <h1 style={{ textAlign: 'center', fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, marginBottom: '26px' }}>
        {isAdmin ? 'Tambah UMKM' : 'Daftarkan UMKM'}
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

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDropFile}
            style={{
              background: 'var(--color-bg-input)',
              borderRadius: '14px',
              padding: '28px 18px',
              textAlign: 'center',
            }}
          >
            {form.fotoUrl ? (
              <div
                style={{
                  width: '100%',
                  maxWidth: '380px',
                  aspectRatio: '2 / 1',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  margin: '0 auto 14px',
                  background: 'var(--color-placeholder)',
                }}
              >
                <img
                  src={form.fotoUrl}
                  alt="Preview Usaha"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  color: 'var(--color-primary)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 12px',
                }}
              >
                <Camera size={26} />
              </div>
            )}

            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Pilih Foto Usaha
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', margin: '4px 0 14px' }}>
              Tarik &amp; letakkan foto di sini, atau klik tombol untuk memilih lalu atur posisi
              gambar agar nama &amp; tampilan usaha terlihat jelas.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                <Upload size={15} /> {form.fotoUrl ? 'Ganti Foto' : 'Unggah Berkas'}
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>
              {form.fotoUrl && (
                <Button type="button" variant="soft" size="sm" onClick={handleOpenRecrop}>
                  <Crop size={15} /> Atur Posisi
                </Button>
              )}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
              Format JPG/PNG, maksimal 5MB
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

          <div className="grid-2-col">
            <Input
              label="Nama Usaha"
              placeholder="Masukkan Nama Usaha"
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
                  className="form-control with-icon"
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                >
                  <option value="">Pilih Kategori Bidang Usaha</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.nama}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {isAdmin && (
            <Input
              label="Nama Pemilik Usaha"
              placeholder="Masukkan Nama Pemilik Usaha"
              icon={<User size={18} />}
              value={form.pemilik}
              onChange={(e) => setForm({ ...form, pemilik: e.target.value })}
            />
          )}

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Deskripsi Usaha</label>
            <textarea
              rows={4}
              className="form-control"
              placeholder="Masukkan Deskripsi Usaha Anda"
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            />
          </div>
        </div>

        {/* Step 3: Produk & Layanan (Opsional) */}
        <ProductFormSection products={products} onChange={setProducts} stepNumber={3} />

        {/* Step 4: Kontak & Lokasi */}
        <div className="card" style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <span style={stepBadgeStyle}>4</span>
            <h2 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Kontak &amp; Lokasi
            </h2>
          </div>

          <div className="grid-2-col">
            <Input
              label="Nomor WhatsApp Usaha"
              placeholder="Masukkan Nomor"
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
                  className="form-control with-icon"
                  value={form.dusun}
                  onChange={(e) => setForm({ ...form, dusun: e.target.value })}
                >
                  <option value="">Pilih Dusun Domisili Usaha</option>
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
              className="form-control"
              placeholder="Masukkan Alamat Usaha Anda"
              value={form.alamatLengkap}
              onChange={(e) => setForm({ ...form, alamatLengkap: e.target.value })}
            />
          </div>

          <div className="section-header-row" style={{ marginBottom: '10px' }}>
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
              <Crosshair size={16} /> Ambil Lokasi Saat Ini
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

            <div className="map-coord-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <Compass size={16} color="var(--color-primary)" />
                <span>
                  {form.latitude}, {form.longitude}
                </span>
              </div>
              <Button type="button" size="sm" onClick={() => setIsCoordModalOpen(true)}>
                Tentukan Titik Koordinat
              </Button>
            </div>
          </div>
        </div>

        {/* Pernyataan & Footer Buttons */}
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
              style={{ marginTop: '3px', width: 16, height: 16, flexShrink: 0 }}
            />
            <span>
              Saya menyatakan bahwa data usaha yang didaftarkan adalah benar dan merupakan usaha
              milik warga <strong>Desa Pohwates</strong> yang siap diverifikasi oleh admin.
            </span>
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
            <Button type="button" variant="grey" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} /> Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              <CheckCircle2 size={16} /> {submitting ? 'Menyimpan...' : 'Simpan UMKM'}
            </Button>
          </div>
        </div>
      </form>

      <CoordinateModal
        isOpen={isCoordModalOpen}
        latitude={form.latitude}
        longitude={form.longitude}
        onClose={() => setIsCoordModalOpen(false)}
        onSave={(lat, lng) => {
          setForm((prev) => ({ ...prev, latitude: lat, longitude: lng }));
          showToast('Titik koordinat berhasil diperbarui!');
        }}
      />

      <ImageCropModal
        isOpen={cropModal.isOpen}
        imageSrc={cropModal.src}
        fileName={cropModal.fileName}
        mimeType={cropModal.mimeType}
        title="Atur Posisi Foto Usaha"
        subtitle="Geser gambar ke atas/bawah atau perbesar agar nama & tampilan UMKM terlihat jelas di semua halaman."
        aspect={2 / 1}
        onCancel={() => setCropModal((prev) => ({ ...prev, isOpen: false }))}
        onApply={({ file, previewUrl }) => {
          setRawFotoSource({
            src: cropModal.src,
            fileName: cropModal.fileName,
            mimeType: cropModal.mimeType,
          });
          setSelectedFile(file);
          setForm((prev) => ({ ...prev, fotoUrl: previewUrl }));
          setCropModal((prev) => ({ ...prev, isOpen: false }));
          showToast('Posisi foto usaha berhasil diterapkan.');
        }}
      />
    </div>
  );
}