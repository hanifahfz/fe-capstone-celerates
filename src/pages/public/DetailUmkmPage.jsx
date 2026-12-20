import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MessageSquare,
  Share2,
  Store,
  Shapes,
  MapPin,
  Copy,
  User,
  ShoppingBag,
  Package,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatWhatsAppUrl } from '../../utils/sanitize';
import { EmptyState } from '../../components/ui/StateFeedback';
import Button from '../../components/ui/Button';
import { API_BASE_URL } from '../../services/api';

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

const normalizeUmkm = (item) => {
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
    pemilik: item.pemilik || item.nama_pemilik || item.owner_name || '',
    kategori: item.kategori || item.nama_kategori || item.category_name || '-',
    deskripsi: item.deskripsi || '',
    nomorWa: item.nomorWa || item.nomor_wa || item.no_wa || item.no_telepon || '',
    dusun: item.dusun || '-',
    alamatLengkap: item.alamatLengkap || item.alamat_lengkap || item.alamat || '',
    fotoUrl: resolveImageUrl(
      item.fotoUrl || item.foto_url || item.foto_usaha || item.foto || item.image_url || ''
    ),
    latitude: item.latitude ?? '-7.16025',
    longitude: item.longitude ?? '112.05068',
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

const buildProductWhatsAppUrl = (phone, namaUsaha, namaProduk) => {
  const digits = String(phone || '').replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const text = `Halo ${namaUsaha}, saya tertarik untuk memesan produk "${namaProduk}" dari PohwatesHub.`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
};

export default function DetailUmkmPage() {
  const { id } = useParams();
  const { umkmList, loading: contextLoading } = useData();
  const { showToast } = useToast();

  const fromList = umkmList.find((item) => String(item.id) === String(id));

  const [fetchedUmkm, setFetchedUmkm] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (fromList || contextLoading) return;

    let isMounted = true;
    const fetchDetail = async () => {
      setFetching(true);
      try {
        const res = await api.get(`/umkm/${id}`);
        const payload = res.data && 'data' in res.data ? res.data.data : res.data;
        const raw = payload?.umkm || payload;
        if (isMounted) {
          setFetchedUmkm(normalizeUmkm(raw));
        }
      } catch {
        if (isMounted) setFetchedUmkm(null);
      } finally {
        if (isMounted) setFetching(false);
      }
    };

    fetchDetail();
    return () => {
      isMounted = false;
    };
  }, [id, fromList, contextLoading]);

  const umkm = fromList || fetchedUmkm;

  if (contextLoading || fetching) {
    return (
      <div className="container" style={{ paddingTop: '64px', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-text-muted)' }}>Memuat profil UMKM...</p>
      </div>
    );
  }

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

  const productList = Array.isArray(umkm.produk) ? umkm.produk : [];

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
    <div className="container" style={{ maxWidth: '1040px', paddingTop: '36px', paddingBottom: '64px' }}>
      {/* Kartu Utama Foto & Judul */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '24px' }}>
        <div
          style={{
            width: '100%',
            aspectRatio: '2 / 1',
            background: 'var(--color-placeholder)',
            overflow: 'hidden',
          }}
        >
          {umkm.fotoUrl && (
            <img
              src={umkm.fotoUrl}
              alt={umkm.namaUsaha}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          )}
        </div>

        <div
          style={{
            padding: 'clamp(18px, 3vw, 26px) clamp(18px, 4vw, 32px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <h1 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800 }}>{umkm.namaUsaha}</h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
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
              flexShrink: 0,
            }}
          >
            <Store size={20} />
          </div>
          <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', fontWeight: 700, color: 'var(--color-primary)' }}>
            Identitas &amp; Profil Usaha
          </h2>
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
            <Shapes size={24} color="var(--color-primary)" strokeWidth={1.8} style={{ flexShrink: 0 }} />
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

      {/* Produk & Layanan (tampil hanya jika UMKM memiliki produk) */}
      {productList.length > 0 && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <div className="section-header-row" style={{ marginBottom: '22px' }}>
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
              <h2
                style={{
                  fontSize: 'clamp(18px, 2.5vw, 20px)',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                }}
              >
                Produk &amp; Layanan
              </h2>
            </div>

            <span className="badge-green">{productList.length} Produk</span>
          </div>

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
                  <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: '#111827', marginBottom: '4px' }}>
                    {prod.nama}
                  </h3>

                  <div style={{ marginBottom: '10px', fontSize: '15px', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {prod.harga > 0 ? formatRupiah(prod.harga) : 'Hubungi Penjual'}
                    {prod.harga > 0 && prod.satuan ? (
                      <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--color-text-muted)' }}>
                        {' '}/ {prod.satuan}
                      </span>
                    ) : null}
                  </div>

                  {prod.deskripsi && (
                    <p
                      style={{
                        fontSize: '13px',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.55,
                        marginBottom: '16px',
                      }}
                    >
                      {prod.deskripsi}
                    </p>
                  )}

                  <a
                    href={buildProductWhatsAppUrl(umkm.nomorWa, umkm.namaUsaha, prod.nama)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-soft btn-full btn-sm"
                    style={{ marginTop: 'auto', padding: '10px 14px' }}
                  >
                    <MessageSquare size={15} /> Pesan Produk
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lokasi Usaha & Titik Peta GPS */}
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
            <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', fontWeight: 700, color: 'var(--color-primary)' }}>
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

        <div style={{ borderRadius: '14px', overflow: 'hidden', height: '260px', marginBottom: '18px' }}>
          <iframe
            title="Lokasi GPS UMKM"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${Number(umkm.longitude) - 0.01}%2C${Number(umkm.latitude) - 0.008}%2C${Number(umkm.longitude) + 0.01}%2C${Number(umkm.latitude) + 0.008}&layer=mapnik&marker=${umkm.latitude}%2C${umkm.longitude}`}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>

        <div className="detail-action-grid">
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