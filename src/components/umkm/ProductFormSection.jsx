import React, { useState } from 'react';
import { Package, Plus, Trash2, Upload, X, Crop } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Button from '../ui/Button';
import ImageCropModal from '../ui/ImageCropModal';

const PRODUCT_ASPECT_OPTIONS = [
  { label: '1:1 (Kotak)', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '16:9 (Lebar)', value: 16 / 9 },
  { label: 'Sesuai Asli', value: 'original' },
];

export default function ProductFormSection({ products, onChange, stepNumber = 3 }) {
  const { showToast } = useToast();
  const [cropState, setCropState] = useState({
    isOpen: false,
    index: -1,
    src: '',
    fileName: '',
    mimeType: 'image/jpeg',
  });

  const handleAddProduct = () => {
    if (products.length >= 20) {
      showToast('Maksimal 20 produk per UMKM.', 'error');
      return;
    }
    onChange([
      ...products,
      {
        localKey: `${Date.now()}-${Math.random()}`,
        nama: '',
        harga: '',
        satuan: '',
        deskripsi: '',
        rawFotoUrl: '',
        fotoUrl: '',
        file: null,
        fileName: '',
      },
    ]);
  };

  const handleUpdateField = (index, field, value) => {
    const next = products.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    onChange(next);
  };

  const handleRemoveProduct = (index) => {
    onChange(products.filter((_, idx) => idx !== index));
  };

  const handleUploadPhoto = (index, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      showToast('Format foto produk harus JPG atau PNG.', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran foto produk maksimal 5MB.', 'error');
      return;
    }

    const sourceUrl = URL.createObjectURL(file);
    setCropState({
      isOpen: true,
      index,
      src: sourceUrl,
      fileName: file.name,
      mimeType: file.type,
    });
  };

  const handleOpenRecrop = (index) => {
    const prod = products[index];
    if (!prod) return;
    const src = prod.originalFotoUrl || prod.fotoUrl;
    if (!src) return;
    setCropState({
      isOpen: true,
      index,
      src,
      fileName: prod.originalFileName || prod.fileName || `produk_${index + 1}.jpg`,
      mimeType: prod.originalMimeType || prod.file?.type || 'image/jpeg',
    });
  };

  const handleApplyProductCrop = ({ file, previewUrl }) => {
    const targetIdx = cropState.index;
    const next = products.map((item, idx) =>
      idx === targetIdx
        ? {
            ...item,
            file,
            fileName: file.name,
            fotoUrl: previewUrl,
            originalFotoUrl: cropState.src,
            originalFileName: cropState.fileName,
            originalMimeType: cropState.mimeType,
          }
        : item
    );
    onChange(next);
    setCropState((prev) => ({ ...prev, isOpen: false }));
    showToast('Posisi foto produk berhasil diterapkan.');
  };

  const handleRemovePhoto = (index) => {
    const next = products.map((item, idx) =>
      idx === index
        ? {
            ...item,
            file: null,
            fileName: '',
            fotoUrl: '',
            rawFotoUrl: '',
            originalFotoUrl: '',
            originalFileName: '',
            originalMimeType: '',
          }
        : item
    );
    onChange(next);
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
    <div className="card" style={{ marginBottom: '22px' }}>
      <div className="section-header-row" style={{ marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <span style={{ ...stepBadgeStyle, marginTop: '2px' }}>{stepNumber}</span>
          <div>
            <h2 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Produk &amp; Layanan{' '}
              <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-text-muted)' }}>
                (Opsional)
              </span>
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              Tambahkan daftar produk atau jasa unggulan yang ditawarkan usaha Anda.
            </p>
          </div>
        </div>

        <Button type="button" variant="soft" size="sm" onClick={handleAddProduct}>
          <Plus size={16} /> Tambah Produk
        </Button>
      </div>

      {products.length === 0 ? (
        <div
          style={{
            background: '#F1FAF3',
            borderRadius: '14px',
            padding: '32px 20px',
            textAlign: 'center',
          }}
        >
          <div style={{ color: '#6E8575', marginBottom: '10px', display: 'grid', placeItems: 'center' }}>
            <Package size={32} strokeWidth={1.6} />
          </div>
          <p
            style={{
              fontSize: '13.5px',
              color: 'var(--color-text-muted)',
              maxWidth: '520px',
              margin: '0 auto 16px',
            }}
          >
            Belum ada produk yang ditambahkan. Anda bisa menambahkan produk sekarang atau nanti
            melalui halaman Edit UMKM.
          </p>
          <Button type="button" onClick={handleAddProduct}>
            <Plus size={16} /> Tambah Produk Pertama
          </Button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {products.map((prod, idx) => (
            <div
              key={prod.id || prod.localKey || idx}
              style={{
                background: '#F2FAF4',
                border: '1px solid #D7E8DC',
                borderRadius: '14px',
                padding: '20px',
              }}
            >
              {/* Header Item Produk */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '14px',
                }}
              >
                <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-primary)' }}>
                  Produk #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveProduct(idx)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-danger-text)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={15} /> Hapus
                </button>
              </div>

              {/* Baris 1: Nama, Harga, Satuan */}
              <div className="grid-3-col" style={{ gap: '14px', marginBottom: '14px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Nama Produk</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Nasi Pecel Pincuk"
                    value={prod.nama}
                    onChange={(e) => handleUpdateField(idx, 'nama', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Harga (Rp)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="form-control"
                    placeholder="Contoh: 15000"
                    value={prod.harga}
                    onChange={(e) =>
                      handleUpdateField(idx, 'harga', e.target.value.replace(/\D/g, ''))
                    }
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Satuan</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="porsi / pcs / kg"
                    value={prod.satuan}
                    onChange={(e) => handleUpdateField(idx, 'satuan', e.target.value)}
                  />
                </div>
              </div>

              {/* Baris 2: Deskripsi & Foto Produk (Opsional) */}
              <div className="grid-2-col" style={{ gap: '14px', alignItems: 'start' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Deskripsi Produk</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    placeholder="Jelaskan singkat keunggulan atau detail produk"
                    value={prod.deskripsi}
                    onChange={(e) => handleUpdateField(idx, 'deskripsi', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Foto Produk (Opsional)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    {prod.fotoUrl && (
                      <div
                        style={{
                          position: 'relative',
                          width: 72,
                          height: 72,
                          borderRadius: '10px',
                          overflow: 'hidden',
                          border: '1px solid #D7E8DC',
                          background: '#FFFFFF',
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={prod.fotoUrl}
                          alt={prod.nama || `Produk ${idx + 1}`}
                          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(idx)}
                          aria-label="Hapus foto produk"
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            width: 20,
                            height: 20,
                            borderRadius: '50%',
                            border: 'none',
                            background: 'rgba(17, 24, 39, 0.72)',
                            color: '#FFFFFF',
                            display: 'grid',
                            placeItems: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <X size={12} />
                        </button>
                      </div>
                    )}

                    <label
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 16px',
                        borderRadius: '10px',
                        background: '#FFFFFF',
                        border: '1px solid #D7E8DC',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--color-text-main)',
                        cursor: 'pointer',
                      }}
                    >
                      <Upload size={15} /> {prod.fotoUrl ? 'Ganti Foto' : 'Unggah'}
                      <input
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={(e) => handleUploadPhoto(idx, e)}
                        style={{ display: 'none' }}
                      />
                    </label>

                    {prod.fotoUrl && (
                      <button
                        type="button"
                        onClick={() => handleOpenRecrop(idx)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          background: '#E8F5EC',
                          border: '1px solid #C6E4CE',
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-primary)',
                          cursor: 'pointer',
                        }}
                      >
                        <Crop size={15} /> Atur Posisi
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                    {prod.fileName || 'Format JPG/PNG, maksimal 5MB'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ImageCropModal
        isOpen={cropState.isOpen}
        imageSrc={cropState.src}
        fileName={cropState.fileName}
        mimeType={cropState.mimeType}
        title="Atur Posisi Foto Produk"
        subtitle="Geser gambar ke atas/bawah atau perbesar agar tampilan produk terlihat jelas."
        aspect={1}
        aspectOptions={PRODUCT_ASPECT_OPTIONS}
        onCancel={() => setCropState((prev) => ({ ...prev, isOpen: false }))}
        onApply={handleApplyProductCrop}
      />
    </div>
  );
}