import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Store,
  Shapes,
  MapPin,
  ShoppingBag,
  Utensils,
  Sparkles,
  Shirt,
  Wrench,
  ArrowRight,
  ArrowUpRight,
  User,
  Box,
  Network,
  Users,
  Handshake,
  FilePlus2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { DUSUN_LIST } from '../../data/mockData';
import Button from '../../components/ui/Button';
import { PohwatesAreaMap } from '../../components/ui/MapComponents';
import heroBeranda from '../../assets/hero-beranda.jpg';

const getCategoryIcon = (nama = '') => {
  const key = nama.toLowerCase();
  if (key.includes('kuliner') || key.includes('makanan') || key.includes('minuman')) {
    return <Utensils size={20} />;
  }
  if (key.includes('dagang') || key.includes('toko') || key.includes('sembako')) {
    return <Store size={20} />;
  }
  if (key.includes('kerajinan') || key.includes('kriya')) {
    return <Sparkles size={20} />;
  }
  if (key.includes('busana') || key.includes('fashion') || key.includes('pakaian')) {
    return <Shirt size={20} />;
  }
  if (key.includes('jasa') || key.includes('bengkel') || key.includes('servis')) {
    return <Wrench size={20} />;
  }
  return <Shapes size={20} />;
};

const getProductCount = (item) => {
  if (Array.isArray(item?.produk)) return item.produk.length;
  if (Array.isArray(item?.products)) return item.products.length;
  if (typeof item?.jumlahProduk === 'number') return item.jumlahProduk;
  if (typeof item?.productCount === 'number') return item.productCount;
  return 0;
};

const formatDusun = (dusun = '') => {
  if (!dusun) return '-';
  return dusun.toLowerCase().startsWith('dusun') ? dusun : `Dusun ${dusun}`;
};

export default function BerandaPage() {
  const { umkmList, myUmkm, categories } = useData();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [seeAllHovered, setSeeAllHovered] = useState(false);
  const [selectedDusun, setSelectedDusun] = useState('');

  const activeUmkmList = useMemo(
    () => umkmList.filter((item) => item.status === 'Aktif'),
    [umkmList]
  );

  const featuredUmkmList = useMemo(() => activeUmkmList.slice(0, 3), [activeUmkmList]);

  const totalProduk = useMemo(
    () => activeUmkmList.reduce((sum, item) => sum + getProductCount(item), 0),
    [activeUmkmList]
  );

  const hasUmkm = user?.role === 'user' && Boolean(myUmkm);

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
      <section style={{ background: 'var(--color-bg-page)', padding: 'clamp(36px, 5vw, 64px) 0' }}>
        <div className="container hero-grid">
          <div>
            <h1
              style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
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
                fontSize: 'clamp(14px, 1.5vw, 16px)',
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
              height: 'clamp(220px, 34vw, 330px)',
              borderRadius: '18px',
              background: 'var(--color-placeholder)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <img
              src={heroBeranda}
              alt="Visual Potensi UMKM Desa Pohwates"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

      {/* Statistik & Kategori UMKM */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '44px 0 56px' }}>
        <div className="container">
          <div className="grid-4-col" style={{ marginBottom: '44px' }}>
            {[
              {
                icon: <Store size={20} />,
                value: `${activeUmkmList.length}`,
                label: 'UMKM Terdaftar',
              },
              {
                icon: <Shapes size={20} />,
                value: `${categories.length} Sektor`,
                label: 'Klaster Usaha Terdata',
              },
              {
                icon: <MapPin size={20} />,
                value: `${DUSUN_LIST.length} Dusun`,
                label: 'Konektivitas Wilayah',
              },
              {
                icon: <ShoppingBag size={20} />,
                value: `${totalProduk} Produk`,
                label: 'Produk & Layanan Lokal',
              },
            ].map((stat, idx) => (
              <div key={idx} className="card" style={{ padding: '24px' }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'var(--color-icon-bg)',
                    color: 'var(--color-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {stat.icon}
                </div>
                <div
                  style={{
                    fontSize: 'clamp(24px, 3vw, 30px)',
                    fontWeight: 800,
                    color: '#111827',
                    lineHeight: 1.2,
                    marginBottom: '4px',
                  }}
                >
                  {stat.value}
                </div>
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
              fontSize: 'clamp(22px, 3vw, 26px)',
              fontWeight: 800,
              color: 'var(--color-primary)',
              marginBottom: '20px',
            }}
          >
            Kategori UMKM
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
              gap: '16px',
            }}
          >
            {categories.map((kat) => (
              <div
                key={kat.id || kat.nama}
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
                  {getCategoryIcon(kat.nama)}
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

      {/* Pilihan UMKM (Rekomendasi Lokal) */}
      <section style={{ background: 'var(--color-bg-page)', padding: '56px 0' }}>
        <div className="container">
          <div
            className="section-header-row"
            style={{ alignItems: 'flex-end', marginBottom: '28px' }}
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
                REKOMENDASI LOKAL
              </p>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3vw, 30px)',
                  fontWeight: 800,
                  color: 'var(--color-primary)',
                  marginBottom: '6px',
                }}
              >
                Pilihan UMKM
              </h2>
              <p style={{ fontSize: '14.5px', color: 'var(--color-text-muted)' }}>
                Kenali berbagai usaha lokal unggulan warga Desa Pohwates yang telah terverifikasi.
              </p>
            </div>

            <Link
              to="/umkm"
              onMouseEnter={() => setSeeAllHovered(true)}
              onMouseLeave={() => setSeeAllHovered(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: seeAllHovered ? 'var(--color-primary)' : '#FFFFFF',
                color: seeAllHovered ? '#FFFFFF' : 'var(--color-primary)',
                padding: '10px 18px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 700,
                flexShrink: 0,
                transform: seeAllHovered ? 'translateY(-1px)' : 'translateY(0)',
                transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
              }}
            >
              Lihat Semua UMKM{' '}
              <ArrowRight
                size={16}
                style={{
                  transform: seeAllHovered ? 'translateX(3px)' : 'translateX(0)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </Link>
          </div>

          {featuredUmkmList.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
              Belum ada UMKM terverifikasi yang dapat ditampilkan saat ini.
            </div>
          ) : (
            <div className="grid-3-col">
              {featuredUmkmList.map((item) => {
                const fotoSrc = item.fotoUrl || item.foto || item.gambar || item.imageUrl;
                const productCount = getProductCount(item);

                return (
                  <div
                    key={item.id}
                    className="card"
                    style={{
                      padding: 0,
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '18px',
                    }}
                  >
                    {/* Thumbnail & Badge Kategori */}
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '2 / 1',
                        background: 'var(--color-placeholder)',
                        display: 'grid',
                        placeItems: 'center',
                        overflow: 'hidden',
                      }}
                    >
                      {fotoSrc ? (
                        <img
                          src={fotoSrc}
                          alt={item.namaUsaha}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <Store size={36} color="#8B9490" strokeWidth={1.8} />
                      )}

                      {item.kategori && (
                        <span
                          className="badge-peach"
                          style={{
                            position: 'absolute',
                            top: '14px',
                            right: '14px',
                            zIndex: 2,
                          }}
                        >
                          {item.kategori}
                        </span>
                      )}
                    </div>

                    {/* Konten Kartu */}
                    <div
                      style={{
                        padding: '20px 22px 22px',
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                      }}
                    >
                      <h3
                        style={{
                          fontSize: '18px',
                          fontWeight: 700,
                          color: '#111827',
                          marginBottom: '8px',
                        }}
                      >
                        {item.namaUsaha}
                      </h3>

                      <p
                        style={{
                          fontSize: '13.5px',
                          color: 'var(--color-text-muted)',
                          lineHeight: 1.55,
                          marginBottom: '16px',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.deskripsi || 'Profil usaha lokal warga Desa Pohwates.'}
                      </p>

                      <div style={{ marginTop: 'auto' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '13.5px',
                            color: 'var(--color-text-muted)',
                            marginBottom: '8px',
                          }}
                        >
                          <MapPin size={15} style={{ flexShrink: 0 }} />
                          <span>{formatDusun(item.dusun)}</span>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                            marginBottom: '18px',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              fontSize: '13.5px',
                              color: 'var(--color-text-muted)',
                              minWidth: 0,
                            }}
                          >
                            <User size={15} style={{ flexShrink: 0 }} />
                            <span
                              style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {item.pemilik || item.namaPemilik || '-'}
                            </span>
                          </div>

                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              background: '#E8F5EC',
                              color: 'var(--color-primary)',
                              padding: '4px 10px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            <Box size={13} /> {productCount} Produk
                          </span>
                        </div>

                        <Link
                          to={`/umkm/${item.id}`}
                          className="btn btn-primary btn-full"
                          style={{ borderRadius: '10px', padding: '11px 16px' }}
                        >
                          Lihat Profil Usaha <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Mengapa Website Ini Dibuat */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '56px 0' }}>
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
                fontSize: 'clamp(22px, 3vw, 28px)',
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

          <div className="grid-3-col">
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
                title: 'Kontak Langsung',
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

      {/* Sebaran Dusun */}
      <section style={{ background: 'var(--color-bg-page)', padding: '56px 0' }}>
        <div className="container grid-2-col" style={{ alignItems: 'center', gap: '32px' }}>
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
                fontSize: 'clamp(22px, 3vw, 28px)',
                fontWeight: 800,
                color: 'var(--color-primary)',
                marginBottom: '20px',
              }}
            >
              Potensi Usaha di Seluruh Dusun Desa Pohwates
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {DUSUN_LIST.map((dusun) => {
                const isSelected = selectedDusun === dusun;
                return (
                  <button
                    key={dusun}
                    type="button"
                    onMouseEnter={() => setSelectedDusun(dusun)}
                    onClick={() => navigate(`/umkm?dusun=${encodeURIComponent(dusun)}`)}
                    style={{
                      background: isSelected ? '#E8F4EC' : '#FFFFFF',
                      border: isSelected
                        ? '1.5px solid var(--color-primary)'
                        : '1.5px solid transparent',
                      padding: '13px 18px',
                      borderRadius: '10px',
                      textAlign: 'left',
                      fontSize: '15px',
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? 'var(--color-primary)' : 'inherit',
                      cursor: 'pointer',
                      boxShadow: 'var(--shadow-card)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span>{dusun}</span>
                    <ArrowRight size={16} opacity={isSelected ? 1 : 0.4} />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              height: '380px',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <PohwatesAreaMap selectedDusun={selectedDusun} umkmList={activeUmkmList} />
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="container" style={{ marginTop: '16px' }}>
        <div className="cta-banner">
          <div style={{ maxWidth: '580px' }}>
            <h2
              style={{
                fontSize: 'clamp(22px, 3vw, 30px)',
                fontWeight: 800,
                marginBottom: '12px',
              }}
            >
              Punya Usaha di Desa Pohwates?
            </h2>
            <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.92 }}>
              Daftarkan usaha Anda sekarang dan jadilah bagian dari PohwatesHub! Tampilkan profil
              usaha agar lebih mudah dikenal dan dijangkau oleh masyarakat luas. Nikmati kemudahan
              proses pendaftaran dan perluas jangkauan informasi usaha Anda.
            </p>
          </div>

          <Button
            variant="peach"
            onClick={handleDaftarClick}
            style={{ padding: '14px 28px', flexShrink: 0 }}
          >
            <FilePlus2 size={18} /> Daftarkan UMKM
          </Button>
        </div>
      </section>
    </div>
  );
}