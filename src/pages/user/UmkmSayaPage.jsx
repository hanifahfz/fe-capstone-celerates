import React from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Store, Shapes, MapPin, Copy, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { EmptyState } from '../../components/ui/StateFeedback';
import Button from '../../components/ui/Button';

export default function UmkmSayaPage() {
  const { user } = useAuth();
  const { umkmList } = useData();
  const { showToast } = useToast();

  // Ambil UMKM milik user yang login (atau fallback item pertama milik Saputri)
  const myUmkm = umkmList.find(
    (item) => Number(item.userId) === Number(user?.id) || item.pemilik === user?.nama
  );

  if (!myUmkm) {
    return (
      <div className="container" style={{ maxWidth: '900px', paddingTop: '48px' }}>
        <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 800, marginBottom: '28px' }}>
          UMKM Saya
        </h1>
        <EmptyState
          title="Anda Belum Mendaftarkan UMKM"
          description="Daftarkan profil usaha Anda sekarang agar dapat tampil di direktori PohwatesHub."
          action={
            <Link to="/daftar-umkm" className="btn btn-primary">
              <PlusCircle size={18} /> Daftarkan UMKM Sekarang
            </Link>
          }
        />
      </div>
    );
  }

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${myUmkm.latitude},${myUmkm.longitude}`;

  return (
    <div className="container" style={{ maxWidth: '1040px', paddingTop: '40px', paddingBottom: '64px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 800, marginBottom: '28px' }}>
        UMKM Saya
      </h1>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ height: '320px', background: 'var(--color-placeholder)' }}>
          {myUmkm.fotoUrl && (
            <img
              src={myUmkm.fotoUrl}
              alt={myUmkm.namaUsaha}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>

        <div
          style={{
            padding: '24px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h2 style={{ fontSize: '26px', fontWeight: 800 }}>{myUmkm.namaUsaha}</h2>
            <span
              className={myUmkm.status === 'Aktif' ? 'badge-green' : 'badge-peach'}
              style={{ marginTop: '6px' }}
            >
              Status: {myUmkm.status}
            </span>
          </div>

          <Link to={`/edit-umkm/${myUmkm.id}`} className="btn btn-primary">
            <Edit3 size={16} /> Edit UMKM
          </Link>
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
          <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>
            Identitas &amp; Profil Usaha
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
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
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-placeholder)' }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600 }}>Nama Pemilik Usaha</div>
              <div style={{ fontSize: '16px', color: 'var(--color-primary)', fontWeight: 600 }}>
                {myUmkm.pemilik}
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
                {myUmkm.kategori}
              </div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>Deskripsi Usaha:</div>
        <p style={{ fontSize: '14px', lineHeight: 1.65 }}>{myUmkm.deskripsi}</p>
      </div>

      {/* Lokasi Usaha */}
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
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Lokasi Usaha &amp; Titik Peta GPS
            </h3>
          </div>
          <span style={{ color: 'var(--color-accent-brown)', fontWeight: 600 }}>{myUmkm.dusun}</span>
        </div>

        <div style={{ marginBottom: '16px', fontSize: '14px' }}>
          <div style={{ fontWeight: 600 }}>Alamat Lengkap Usaha:</div>
          <div>{myUmkm.alamatLengkap}</div>
        </div>

        <div style={{ borderRadius: '14px', overflow: 'hidden', height: '260px', marginBottom: '18px' }}>
          <iframe
            title="Lokasi UMKM Saya"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${Number(myUmkm.longitude) - 0.01}%2C${Number(myUmkm.latitude) - 0.008}%2C${Number(myUmkm.longitude) + 0.01}%2C${Number(myUmkm.latitude) + 0.008}&layer=mapnik&marker=${myUmkm.latitude}%2C${myUmkm.longitude}`}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '14px' }}>
          <a href={googleMapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-full">
            <MapPin size={18} /> Buka Petunjuk Arah Google Maps
          </a>
          <Button
            variant="soft"
            fullWidth
            onClick={() => {
              navigator.clipboard.writeText(myUmkm.alamatLengkap);
              showToast('Alamat lengkap disalin!');
            }}
          >
            <Copy size={18} /> Salin Alamat Lengkap
          </Button>
        </div>
      </div>
    </div>
  );
}