import React, { useState, useEffect } from 'react';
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
  Crop,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { DUSUN_LIST } from '../../data/mockData';
import { sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/StateFeedback';
import { LocationPickerMap, CoordinateModal } from '../../components/ui/MapComponents';
import ImageCropModal from '../../components/ui/ImageCropModal';
import ProductFormSection from '../../components/umkm/ProductFormSection';
import api, { API_BASE_URL } from '../../services/api';

const resolveImageUrl = (url) => {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('blob:') ||
    url.startsWith('data:')
  ) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${API_BASE_URL}${cleanPath}`;
};

const normalizeProductForForm = (p, idx) => {
  const rawFotoUrl = p.rawFotoUrl ?? p.foto_url ?? '';
  return {
    id: p.id,
    localKey: p.id || `prod-${idx}`,
    nama: p.nama || '',
    harga: p.harga !== null && p.harga !== undefined ? String(p.harga) : '',
    satuan: p.satuan || '',
    deskripsi: p.deskripsi || '',
    rawFotoUrl,
    fotoUrl: resolveImageUrl(rawFotoUrl || p.fotoUrl || ''),
    file: null,
    fileName: '',
  };
};

const normalizeUmkm = (raw) => {
  if (!raw) return null;
  const rawProducts = Array.isArray(raw.produk)
    ? raw.produk
    : Array.isArray(raw.products)
    ? raw.products
    : [];

  return {
    id: raw.id,
    namaUsaha: raw.namaUsaha || raw.nama_usaha || raw.nama || '',
    pemilik: raw.pemilik || raw.nama_pemilik || raw.owner_name || '',
    kategori: raw.kategori || raw.nama_kategori || raw.category_name || '',
    kategoriId: raw.kategoriId || raw.kategori_id || raw.category_id || '',
    deskripsi: raw.deskripsi || '',
    nomorWa: raw.nomorWa || raw.nomor_wa || raw.no_wa || raw.no_telepon || '',
    dusun: raw.dusun || '',
    alamatLengkap: raw.alamatLengkap || raw.alamat_lengkap || raw.alamat || '',
    latitude: String(raw.latitude ?? '-7.16025'),
    longitude: String(raw.longitude ?? '112.05068'),
    fotoUrl: resolveImageUrl(
      raw.fotoUrl || raw.foto_url || raw.foto_usaha || raw.foto || raw.image_url || ''
    ),
    produk: rawProducts.map(normalizeProductForForm),
  };
};

export default function EditUmkmPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { umkmList, categories, updateUmkm } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const isAdmin = user?.role === 'admin';

  const [target, setTarget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawFotoSource, setRawFotoSource] = useState(null);
  const [cropModal, setCropModal] = useState({
    isOpen: false,
    src: '',
    fileName: '',
    mimeType: 'image/jpeg',
  });
  const [removeFoto, setRemoveFoto] = useState(false);
  const [products, setProducts] = useState([]);
  const [isCoordModalOpen, setIsCoordModalOpen] = useState(false);

  const [form, setForm] = useState({
    namaUsaha: '',
    pemilik: '',
    kategori: '',
    deskripsi: '',
    nomorWa: '',
    dusun: '',
    alamatLengkap: '',
    latitude: '-7.16025',
    longitude: '112.05068',
    fotoUrl: '',
    agreed: true,
  });

  useEffect(() => {
    let isMounted = true;

    const unwrapUmkm = (payload) => {
      if (!payload) return null;
      if (payload.umkm) return payload.umkm;
      return payload;
    };

    const applyTarget = (raw) => {
      const normalized = normalizeUmkm(raw);
      if (!normalized || !isMounted) return;
      setTarget(normalized);
      setProducts(normalized.produk);
      setForm({
        namaUsaha: normalized.namaUsaha,
        pemilik: normalized.pemilik,
        kategori: normalized.kategori,
        deskripsi: normalized.deskripsi,
        nomorWa: normalized.nomorWa,
        dusun: normalized.dusun,
        alamatLengkap: normalized.alamatLengkap,
        latitude: normalized.latitude,
        longitude: normalized.longitude,
        fotoUrl: normalized.fotoUrl,
        agreed: true,
      });
    };

    const loadUmkm = async () => {
      setLoading(true);
      try {
        const fromList = umkmList.find((item) => String(item.id) === String(id));
        if (fromList) {
          applyTarget(fromList);
          return;
        }

        try {
          const meRes = await api.get('/umkm/me');
          const meData = unwrapUmkm(meRes.data?.data ?? meRes.data);
          const myItem = Array.isArray(meData)
            ? meData.find((item) => String(item.id) === String(id)) || meData[0]
            : meData;

          if (myItem && (!isAdmin || String(myItem.id) === String(id))) {
            applyTarget(myItem);
            return;
          }
        } catch {
          // Lanjut ke fallback detail
        }

        const detailRes = await api.get(`/umkm/${id}`);
        const detailData = unwrapUmkm(detailRes.data?.data ?? detailRes.data);
        if (detailData) {
          applyTarget(detailData);
        }
      } catch (err) {
        console.error('Gagal memuat data UMKM:', err);
        if (isMounted) setTarget(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadUmkm();

    return () => {
      isMounted = false;
    };
  }, [id, umkmList, isAdmin]);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '48px', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-text-muted)' }}>Memuat data UMKM...</p>
      </div>
    );
  }

  if (!target) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <EmptyState title="Data UMKM tidak ditemukan" />
      </div>
    );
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

  const handleFileChange = (e) => {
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
        showToast('Titik koordinat GPS berhasil diperbarui!');
      },
      () => {
        showToast('Izin lokasi ditolak, silakan klik langsung pada peta.', 'error');
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isAdmin && !form.pemilik.trim()) {
      showToast('Nama Pemilik Usaha wajib diisi.', 'error');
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
      showToast('Centang pernyataan kebenaran data terlebih dahulu.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('nama_usaha', sanitizeInput(form.namaUsaha));
      if (isAdmin) {
        formData.append('nama_pemilik', sanitizeInput(form.pemilik));
      }

      const selectedCat = categories.find((c) => c.nama === form.kategori);
      const categoryId = selectedCat?.id || target.kategoriId;
      if (categoryId) {
        formData.append('category_id', categoryId);
      }

      formData.append('deskripsi', sanitizeInput(form.deskripsi));
      formData.append('nomor_wa', sanitizeInput(form.nomorWa));
      formData.append('dusun', form.dusun);
      formData.append('alamat_lengkap', sanitizeInput(form.alamatLengkap));
      formData.append('latitude', form.latitude);
      formData.append('longitude', form.longitude);

      if (selectedFile) {
        formData.append('foto', selectedFile);
      } else if (removeFoto) {
        formData.append('remove_foto', 'true');
      }

      const productsPayload = products.map((item, idx) => {
        const fileKey = item.file ? `product_foto_${idx}` : null;
        if (item.file && fileKey) {
          formData.append(fileKey, item.file);
        }
        return {
          id: item.id || null,
          nama: sanitizeInput(item.nama),
          harga: Number(String(item.harga || '').replace(/\D/g, '')) || 0,
          satuan: sanitizeInput(item.satuan || ''),
          deskripsi: sanitizeInput(item.deskripsi || ''),
          foto_url: item.file ? null : item.rawFotoUrl || null,
          file_key: fileKey,
        };
      });

      formData.append('products', JSON.stringify(productsPayload));

      await updateUmkm(target.id, formData);
      showToast('Perubahan data UMKM berhasil disimpan!');
      navigate(-1);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan perubahan UMKM.', 'error');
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

          <div className="grid-2-col">
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                Foto Utama Saat Ini:
              </div>
              <div
                style={{
                  width: '100%',
                  aspectRatio: '2 / 1',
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0, flex: 1 }}>
                  {selectedFile?.name || (form.fotoUrl ? 'foto_umkm.jpg' : 'Belum ada foto')}
                </span>
                {form.fotoUrl && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                    <button
                      type="button"
                      onClick={handleOpenRecrop}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-primary)',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      <Crop size={14} /> Atur Posisi
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setRawFotoSource(null);
                        setRemoveFoto(true);
                        setForm({ ...form, fotoUrl: '' });
                      }}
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
                )}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                Ganti / Unggah Foto Tambahan:
              </div>
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDropFile}
                style={{
                  width: '100%',
                  aspectRatio: '2 / 1',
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

          <div className="grid-2-col">
            <Input
              label="Nama Usaha"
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
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                >
                  <option value="">Pilih Kategori</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.nama}>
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
                  <option value="">Pilih Dusun</option>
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
              <CheckCircle2 size={16} /> {submitting ? 'Menyimpan...' : 'Simpan Perubahan UMKM'}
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
          setRemoveFoto(false);
          setForm((prev) => ({ ...prev, fotoUrl: previewUrl }));
          setCropModal((prev) => ({ ...prev, isOpen: false }));
          showToast('Posisi foto usaha berhasil diterapkan.');
        }}
      />
    </div>
  );
}