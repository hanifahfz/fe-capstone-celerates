import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit3,
  Store,
  Shapes,
  MapPin,
  Copy,
  PlusCircle,
  Clock,
  User,
  ShoppingBag,
  Package,
  Plus,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { EmptyState } from '../../components/ui/StateFeedback';
import Button from '../../components/ui/Button';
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

const normalizeUmkm = (raw, fallbackOwner = '') => {
  if (!raw) return null;
  const item = Array.isArray(raw) ? raw[0] : raw?.umkm || raw;
  if (!item || !item.id) return null;

  const rawProducts = Array.isArray(item.produk)
    ? item.produk
    : Array.isArray(item.products)
    ? item.products
    : [];

  return {
    ...item,
    id: item.id,
    namaUsaha: item.namaUsaha || item.nama_usaha || item.nama || '',
    pemilik: item.pemilik || item.nama_pemilik || item.owner_name || fallbackOwner,
    kategori: item.kategori || item.nama_kategori || item.category_name || '-',
    deskripsi: item.deskripsi || '',
    dusun: item.dusun || '-',
    alamatLengkap: item.alamatLengkap || item.alamat_lengkap || item.alamat || '',
    fotoUrl: resolveImageUrl(
      item.fotoUrl || item.foto_url || item.foto_usaha || item.foto || item.image_url || ''
    ),
    latitude: item.latitude ?? -7.16025,
    longitude: item.longitude ?? 112.05068,
    status: item.status || 'Verifikasi',
    produk: rawProducts.map((p) => ({
      ...p,
      nama: p.nama || '',
      harga: Number(p.harga) || 0,
      satuan: p.satuan || '',
      deskripsi: p.deskripsi || '',
      fotoUrl: resolveImageUrl(p.fotoUrl || p.foto_url || ''),
    })),
  };
};

const formatRupiah = (amount) => `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;

export default function UmkmSayaPage() {
  const { user } = useAuth();
  const { myUmkm: contextMyUmkm } = useData();
  const { showToast } = useToast();

  const [myUmkm, setMyUmkm] = useState(() => normalizeUmkm(contextMyUmkm, user?.nama));
  const [loading, setLoading] = useState(!contextMyUmkm);

  useEffect(() => {
    let isMounted = true;

    if (contextMyUmkm) {
      setMyUmkm(normalizeUmkm(contextMyUmkm, user?.nama));
      setLoading(false);
    }

    const fetchMyUmkm = async () => {
      if (!contextMyUmkm) setLoading(true);
      try {
        const res = await api.get('/umkm/me');
        const payload = res.data && 'data' in res.data ? res.data.data : res.data;
        const normalized = normalizeUmkm(payload, user?.nama);
        if (isMounted) {
          setMyUmkm(normalized);
        }
      } catch {
        if (isMounted && !contextMyUmkm) {
          setMyUmkm(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (user) {
      fetchMyUmkm();
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [user, contextMyUmkm]);

  if (loading) {
    return (
      <div className="container" style={{ maxWidth: '900px', paddingTop: '48px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, marginBottom: '28px' }}>
          UMKM Saya
        </h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Memuat data UMKM Anda...</p>
      </div>
    );
  }

  // 1. Belum mendaftarkan UMKM
  if (!myUmkm) {
    return (
      <div className="container" style={{ maxWidth: '900px', paddingTop: '48px' }}>
        <h1 style={{ textAlign: 'center', fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, marginBottom: '28px' }}>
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

  const normalizedStatus = String(myUmkm.status).toLowerCase();
  const isPending = [
    'pending',
    'verifikasi',
    'menunggu verifikasi',
    'menunggu_verifikasi',
  ].includes(normalizedStatus);

  // 2. Sudah mendaftar, sedang menunggu verifikasi admin
  if (isPending) {
    return (
      <div className="container" style={{ maxWidth: '900px', paddingTop: '40px', paddingBottom: '64px' }}>
        <h1 style={{ textAlign: 'center', fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, marginBottom: '28px' }}>
          UMKM Saya
        </h1>

        <div
          className="card"
          style={{
            textAlign: 'center',
            padding: 'clamp(28px, 5vw, 48px) clamp(20px, 4vw, 32px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: '#fef3c7',
              color: '#d97706',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Clock size={32} />
          </div>

          <span className="badge-peach" style={{ fontSize: '13px', fontWeight: 600 }}>
            Menunggu Verifikasi Admin
          </span>

          <h2 style={{ fontSize: 'clamp(19px, 2.5vw, 22px)', fontWeight: 800, margin: '4px 0 0' }}>
            {myUmkm.namaUsaha}
          </h2>

          <p style={{ maxWidth: '520px', color: 'var(--color-text-muted)', lineHeight: 1.6, fontSize: '14px' }}>
            Pengajuan pendaftaran UMKM Anda telah diterima dan sedang ditinjau oleh Admin Desa
            Pohwates. Profil usaha akan otomatis tampil di katalog publik setelah disetujui.
          </p>

          <Link to={`/edit-umkm/${myUmkm.id}`} className="btn btn-primary" style={{ marginTop: '8px' }}>
            <Edit3 size={16} /> Edit Data Pengajuan
          </Link>
        </div>
      </div>
    );
  }

  // 3. Sudah Aktif / Terverifikasi
  const productList = Array.isArray(myUmkm.produk) ? myUmkm.produk : [];
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${myUmkm.latitude},${myUmkm.longitude}`;

  return (
    <div className="container" style={{ maxWidth: '1040px', paddingTop: '36px', paddingBottom: '64px' }}>
      <h1 style={{ textAlign: 'center', fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, marginBottom: '28px' }}>
        UMKM Saya
      </h1>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '24px' }}>
        <div
          style={{
            width: '100%',
            aspectRatio: '2 / 1',
            background: 'var(--color-placeholder)',
            overflow: 'hidden',
          }}
        >
          {myUmkm.fotoUrl && (
            <img
              src={myUmkm.fotoUrl}
              alt={myUmkm.namaUsaha}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          )}
        </div>

        <div
          style={{
            padding: 'clamp(18px, 3vw, 24px) clamp(18px, 4vw, 32px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h2 style={{ fontSize: 'clamp(21px, 3vw, 26px)', fontWeight: 800 }}>{myUmkm.namaUsaha}</h2>
            <span
              className={
                normalizedStatus === 'aktif' || normalizedStatus === 'approved'
                  ? 'badge-green'
                  : 'badge-peach'
              }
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
              flexShrink: 0,
            }}
          >
            <Store size={20} />
          </div>
          <h3 style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', fontWeight: 700, color: 'var(--color-primary)' }}>
            Identitas &amp; Profil Usaha
          </h3>
        </div>

        <div className="grid-2-col" style={{ marginBottom: '20px' }}>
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
            <User size={24} color="var(--color-primary)" strokeWidth={1.8} style={{ flexShrink: 0 }} />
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
            <Shapes size={24} color="var(--color-primary)" strokeWidth={1.8} style={{ flexShrink: 0 }} />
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

      {/* Produk & Layanan */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="section-header-row" style={{ marginBottom: '20px' }}>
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
                flexShrink: 0,
              }}
            >
              <ShoppingBag size={20} />
            </div>
            <h3
              style={{
                fontSize: 'clamp(18px, 2.5vw, 20px)',
                fontWeight: 700,
                color: 'var(--color-primary)',
              }}
            >
              Produk &amp; Layanan
            </h3>
          </div>

          <span className="badge-green">{productList.length} Produk</span>
        </div>

        {productList.length === 0 ? (
          <div
            style={{
              background: '#F1FAF3',
              borderRadius: '14px',
              padding: '28px 20px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: '#6E8575',
                marginBottom: '10px',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Package size={32} strokeWidth={1.6} />
            </div>
            <p
              style={{
                fontSize: '13.5px',
                color: 'var(--color-text-muted)',
                maxWidth: '480px',
                margin: '0 auto 16px',
              }}
            >
              Belum ada produk atau layanan yang ditambahkan. Tambahkan katalog produk agar calon
              pembeli dapat melihat penawaran usaha Anda.
            </p>
            <Link to={`/edit-umkm/${myUmkm.id}`} className="btn btn-primary btn-sm">
              <Plus size={16} /> Tambah Produk di Edit UMKM
            </Link>
          </div>
        ) : (
          <div className="grid-3-col" style={{ gap: '18px' }}>
            {productList.map((prod, idx) => (
              <div
                key={prod.id || idx}
                style={{
                  border: '1px solid #E2EDE5',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#FFFFFF',
                }}
              >
                <div
                  style={{
                    height: '165px',
                    background: prod.fotoUrl ? '#FFFFFF' : '#EDF8F0',
                    borderBottom: '1px solid #EDF3EE',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {prod.fotoUrl ? (
                    <img
                      src={prod.fotoUrl}
                      alt={prod.nama}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <Package size={34} color="#7A9381" strokeWidth={1.6} />
                  )}
                </div>

                <div
                  style={{
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                  }}
                >
                  <h4
                    style={{
                      fontSize: '15.5px',
                      fontWeight: 700,
                      color: '#111827',
                      marginBottom: '4px',
                    }}
                  >
                    {prod.nama}
                  </h4>

                  <div
                    style={{
                      marginBottom: '10px',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: 'var(--color-primary)',
                    }}
                  >
                    {prod.harga > 0 ? formatRupiah(prod.harga) : 'Hubungi Penjual'}
                    {prod.harga > 0 && prod.satuan ? (
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 400,
                          color: 'var(--color-text-muted)',
                        }}
                      >
                        {' '}
                        / {prod.satuan}
                      </span>
                    ) : null}
                  </div>

                  {prod.deskripsi && (
                    <p
                      style={{
                        fontSize: '13px',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.55,
                      }}
                    >
                      {prod.deskripsi}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lokasi Usaha */}
      <div className="card">
        <div className="section-header-row" style={{ marginBottom: '16px' }}>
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
                flexShrink: 0,
              }}
            >
              <MapPin size={20} />
            </div>
            <h3 style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', fontWeight: 700, color: 'var(--color-primary)' }}>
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

        <div className="detail-action-grid">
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