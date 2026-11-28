import { Link, useNavigate } from 'react-router-dom';
import {
  Store,
  Shapes,
  MapPin,
  FileCheck2,
  Utensils,
  Sparkles,
  Shirt,
  Wrench,
  ArrowRight,
  Network,
  Users,
  Handshake,
  FilePlus2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { DUSUN_LIST } from '../../data/mockData';
import Button from '../../components/ui/Button';
import { useToast } from '../../context/ToastContext';
import mapPohwates from '../../assets/map-pohwates.png';

export default function BerandaPage() {
  const { umkmList, categories } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const kategoriUtama = [
    { nama: 'Kuliner', icon: <Utensils size={20} /> },
    { nama: 'Perdagangan', icon: <Store size={20} /> },
    { nama: 'Kerajinan', icon: <Sparkles size={20} /> },
    { nama: 'Busana', icon: <Shirt size={20} /> },
    { nama: 'Jasa', icon: <Wrench size={20} /> },
  ];

const { showToast } = useToast();

const hasUmkm =
  user?.role === 'user' &&
  umkmList.some(
    (item) => Number(item.userId) === Number(user.id) || item.pemilik === user.nama
  );

const handleDaftarClick = () => {
  if (!user) {
    navigate('/login');
  } else if (hasUmkm) {
    showToast('Anda sudah mendaftarkan UMKM. Silakan kelola di halaman UMKM Saya.');
    navigate('/umkm-saya');
  } else {
    navigate('/daftar-umkm');
  }
};

  return (
    <div>
      {/* Hero Section */}
      <section style={{ background: 'var(--color-bg-page)', padding: '64px 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '42px',
                fontWeight: 800,
                color: 'var(--color-primary)',
                lineHeight: 1.2,
                marginBottom: '18px',
              }}
            >
              Pemberdayaan &amp; Direktori Potensi Usaha Lokal Desa Pohwates
            </h1>
            <p
              style={{
                fontSize: '16px',
                color: 'var(--color-text-main)',
                marginBottom: '28px',
                maxWidth: '540px',
              }}
            >
              Temukan berbagai informasi UMKM Desa Pohwates, mulai dari profil usaha, bidang usaha,
              hingga produk dan jasa yang ditawarkan oleh para pelaku UMKM secara mudah, transparan,
              dan terpercaya.
            </p>
            <Link to="/umkm" className="btn btn-primary" style={{ padding: '14px 36px' }}>
              Jelajahi UMKM
            </Link>
          </div>

          <div
            style={{
              height: '330px',
              borderRadius: '18px',
              background: 'var(--color-placeholder)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              color: '#546358',
              fontWeight: 600,
            }}
          >
            <span>Visual Potensi UMKM Desa Pohwates</span>
          </div>
        </div>
      </section>

      {/* Statistik & Kategori UMKM */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '44px 0 56px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px',
              marginBottom: '44px',
            }}
          >
            {[
              { icon: <Store size={20} />, value: `${umkmList.length}`, label: 'UMKM Terdaftar' },
              {
                icon: <Shapes size={20} />,
                value: `${categories.length} Sektor`,
                label: 'Klaster Usaha Terdata',
              },
              { icon: <MapPin size={20} />, value: '4 Dusun', label: 'Konektivitas Wilayah' },
              {
                icon: <FileCheck2 size={20} />,
                value: '100% Gratis',
                label: 'Pendaftaran Usaha',
              },
            ].map((stat, idx) => (
              <div key={idx} className="card" style={{ padding: '22px' }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 8,
                    background: 'var(--color-icon-bg)',
                    color: 'var(--color-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  {stat.icon}
                </div>
                <div style={{ fontSize: '30px', fontWeight: 700 }}>{stat.value}</div>
                <div style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <p
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: 'var(--color-accent-brown)',
              marginBottom: '4px',
            }}
          >
            EKOSISTEM WARGA
          </p>
          <h2
            style={{
              fontSize: '26px',
              fontWeight: 800,
              color: 'var(--color-primary)',
              marginBottom: '20px',
            }}
          >
            Kategori UMKM
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '18px' }}>
            {kategoriUtama.map((kat) => (
              <div
                key={kat.nama}
                className="card"
                onClick={() => navigate(`/umkm?kategori=${encodeURIComponent(kat.nama)}`)}
                style={{ padding: '20px', cursor: 'pointer', transition: 'transform 0.2s' }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: 'var(--color-icon-bg)',
                    color: 'var(--color-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {kat.icon}
                </div>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <span style={{ fontWeight: 700, fontSize: '15px' }}>{kat.nama}</span>
                  <ArrowRight size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mengapa Website Ini Dibuat */}
      <section style={{ background: 'var(--color-bg-page)', padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <p
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: 'var(--color-accent-brown)',
                marginBottom: '6px',
              }}
            >
              PRINSIP GOTONG ROYONG MODERN
            </p>
            <h2
              style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--color-primary)',
                marginBottom: '8px',
              }}
            >
              Mengapa Website Ini Dibuat?
            </h2>
            <p style={{ fontSize: '14px', maxWidth: '520px', margin: '0 auto' }}>
              Inisiatif digitalisasi desa yang dibangun untuk menjembatani potensi warga Pohwates
              dengan pasar yang lebih luas.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              {
                icon: <Network size={20} />,
                title: 'Akses Terpusat & Terverifikasi',
                desc: 'Semua data usaha terhubung langsung dengan verifikasi admin, menjamin keaslian pelaku usaha lokal.',
              },
              {
                icon: <Users size={20} />,
                title: 'Promosi & Pengenalan Usaha Lokal',
                desc: 'Menjadi wadah digital bagi pelaku UMKM untuk memperkenalkan usaha kepada masyarakat luas.',
              },
              {
                icon: <Handshake size={20} />,
                title: 'Kontak Langsung Tanpa Potongan',
                desc: 'Pembeli dan mitra langsung terhubung ke nomor WhatsApp pemilik usaha.',
              },
            ].map((item, i) => (
              <div key={i} className="card">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: 'var(--color-icon-bg)',
                    color: 'var(--color-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sebaran Dusun dengan Stroke Hijau Pohwates */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '56px 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: 'var(--color-accent-brown)',
                marginBottom: '6px',
              }}
            >
              SEBARAN DUSUN
            </p>
            <h2
              style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--color-primary)',
                marginBottom: '20px',
              }}
            >
              Potensi Usaha di Seluruh Dusun Desa Pohwates
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {DUSUN_LIST.map((dusun) => (
                <button
                  key={dusun}
                  onClick={() => navigate(`/umkm?dusun=${encodeURIComponent(dusun)}`)}
                  style={{
                    background: '#FFFFFF',
                    border: 'none',
                    padding: '13px 18px',
                    borderRadius: '10px',
                    textAlign: 'left',
                    fontSize: '16px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {dusun}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <img
              src={mapPohwates}
              alt="Peta Wilayah Desa Pohwates, Kec. Kepohbaru, Kab. Bojonegoro"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="container" style={{ marginTop: '56px' }}>
        <div
          style={{
            background: 'var(--color-primary)',
            color: '#FFFFFF',
            borderRadius: '20px',
            padding: '44px 52px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 800, marginBottom: '12px' }}>
              Punya Usaha di Desa Pohwates?
            </h2>
            <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.92 }}>
              Daftarkan usaha Anda sekarang dan jadilah bagian dari PohwatesHub! Tampilkan profil
              usaha agar lebih mudah dikenal dan dijangkau oleh masyarakat luas. Nikmati kemudahan
              proses pendaftaran dan perluas jangkauan informasi usaha Anda.
            </p>
          </div>

          <Button variant="peach" onClick={handleDaftarClick} style={{ padding: '14px 28px' }}>
            <FilePlus2 size={18} /> Daftarkan UMKM
          </Button>
        </div>
      </section>
    </div>
  );
}