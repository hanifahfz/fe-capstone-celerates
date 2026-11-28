import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MessageSquare,
  Share2,
  Store,
  Shapes,
  MapPin,
  Copy,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatWhatsAppUrl } from '../../utils/sanitize';
import { EmptyState } from '../../components/ui/StateFeedback';
import Button from '../../components/ui/Button';

export default function DetailUmkmPage() {
  const { id } = useParams();
  const { umkmList } = useData();
  const { showToast } = useToast();

  const umkm = umkmList.find((item) => Number(item.id) === Number(id));

  if (!umkm) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <EmptyState
          title="Profil UMKM tidak ditemukan"
          description="Data usaha yang Anda cari mungkin telah dihapus atau belum tersedia."
          action={
            <Link to="/umkm" className="btn btn-primary">
              Kembali ke Katalog UMKM
            </Link>
          }
        />
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Tautan profil usaha berhasil disalin!');
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(umkm.alamatLengkap);
    showToast('Alamat lengkap berhasil disalin!');
  };

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${umkm.latitude},${umkm.longitude}`;

  return (
    <div className="container" style={{ maxWidth: '1040px', paddingTop: '40px', paddingBottom: '64px' }}>
      {/* Kartu Utama Foto & Judul */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ height: '340px', background: 'var(--color-placeholder)' }}>
          {umkm.fotoUrl && (
            <img
              src={umkm.fotoUrl}
              alt={umkm.namaUsaha}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>

        <div
          style={{
            padding: '26px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <h1 style={{ fontSize: '28px', fontWeight: 800 }}>{umkm.namaUsaha}</h1>

          <div style={{ display: 'flex', gap: '12px' }}>
            <a
              href={formatWhatsAppUrl(umkm.nomorWa, umkm.namaUsaha)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageSquare size={18} /> Pesan via WhatsApp
            </a>
            <Button variant="soft" onClick={handleShare}>
              <Share2 size={18} /> Bagikan
            </Button>
          </div>
        </div>
      </div>

      {/* Identitas & Profil Usaha */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              background: 'var(--color-primary)',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Store size={20} />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>
            Identitas &amp; Profil Usaha
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              background: 'var(--color-bg-input)',
              padding: '16px 20px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'var(--color-placeholder)',
              }}
            />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600 }}>Nama Pemilik Usaha</div>
              <div style={{ fontSize: '16px', color: 'var(--color-primary)', fontWeight: 600 }}>
                {umkm.pemilik}
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'var(--color-bg-input)',
              padding: '16px 20px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'var(--color-accent-peach)',
                color: 'var(--color-accent-peach-text)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Shapes size={20} />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600 }}>Kategori Usaha</div>
              <div style={{ fontSize: '16px', color: 'var(--color-primary)', fontWeight: 600 }}>
                {umkm.kategori}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
            Deskripsi Usaha:
          </div>
          <p style={{ fontSize: '14px', lineHeight: 1.65 }}>{umkm.deskripsi}</p>
        </div>
      </div>

      {/* Lokasi Usaha & Titik Peta GPS */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                background: 'var(--color-primary)',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <MapPin size={20} />
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Lokasi Usaha &amp; Titik Peta GPS
            </h2>
          </div>

          <span style={{ color: 'var(--color-accent-brown)', fontWeight: 600, fontSize: '15px' }}>
            {umkm.dusun}
          </span>
        </div>

        <div style={{ marginBottom: '16px', fontSize: '14px' }}>
          <div style={{ fontWeight: 600 }}>Alamat Lengkap Usaha:</div>
          <div>{umkm.alamatLengkap}</div>
        </div>

        <div style={{ borderRadius: '14px', overflow: 'hidden', height: '280px', marginBottom: '18px' }}>
          <iframe
            title="Lokasi GPS UMKM"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${Number(umkm.longitude) - 0.01}%2C${Number(umkm.latitude) - 0.008}%2C${Number(umkm.longitude) + 0.01}%2C${Number(umkm.latitude) + 0.008}&layer=mapnik&marker=${umkm.latitude}%2C${umkm.longitude}`}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '14px' }}>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-full"
          >
            <MapPin size={18} /> Buka Petunjuk Arah Google Maps
          </a>
          <Button variant="soft" fullWidth onClick={handleCopyAddress}>
            <Copy size={18} /> Salin Alamat Lengkap
          </Button>
        </div>
      </div>
    </div>
  );
}