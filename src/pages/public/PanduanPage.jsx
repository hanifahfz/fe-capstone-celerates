import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  MapPin,
  MessageCircle,
  UserPlus,
  Store,
  Compass,
  CheckCircle2,
  Edit3,
} from 'lucide-react';

const PANDUAN_PENGUNJUNG = [
  {
    step: '01',
    icon: <Search size={22} />,
    title: 'Jelajahi & Cari UMKM',
    desc: 'Buka menu Katalog UMKM atau pilih sektor usaha di halaman Beranda. Gunakan kolom pencarian maupun filter Kategori dan Dusun (Pohwates, Kenting, Clingur, Wirosobo) untuk menemukan usaha yang Anda cari.',
  },
  {
    step: '02',
    icon: <Store size={22} />,
    title: 'Lihat Profil & Katalog Produk',
    desc: 'Klik tombol "Lihat Profil Usaha" pada kartu UMKM untuk melihat deskripsi lengkap usaha, nama pemilik, alamat dusun, serta daftar produk atau layanan beserta kisaran harganya.',
  },
  {
    step: '03',
    icon: <MapPin size={22} />,
    title: 'Cek Lokasi di Peta GPS',
    desc: 'Gunakan peta interaktif di halaman detail usaha untuk melihat titik lokasi UMKM secara akurat, menyalin alamat lengkap, atau membuka petunjuk arah langsung ke Google Maps.',
  },
  {
    step: '04',
    icon: <MessageCircle size={22} />,
    title: 'Hubungi Pemilik via WhatsApp',
    desc: 'Klik tombol "Hubungi via WhatsApp" untuk terhubung langsung dengan pelaku UMKM terkait pemesanan produk, ketersediaan stok, atau kerja sama usaha tanpa perantara.',
  },
];

const PANDUAN_UMKM = [
  {
    step: '01',
    icon: <UserPlus size={22} />,
    title: 'Buat Akun Pengguna',
    desc: 'Klik tombol Daftar / Masuk di bagian atas halaman, lalu isi nama lengkap, alamat email aktif, nomor HP, dan kata sandi untuk membuat akun pelaku UMKM.',
  },
  {
    step: '02',
    icon: <Store size={22} />,
    title: 'Isi Formulir Pendaftaran UMKM (4 Langkah)',
    desc: 'Masuk ke menu "Daftarkan UMKM", lalu lengkapi: (1) Foto utama usaha (maks. 5MB), (2) Identitas & deskripsi usaha, (3) Daftar produk/layanan beserta foto & harga, serta (4) Nomor WhatsApp dan alamat dusun.',
  },
  {
    step: '03',
    icon: <Compass size={22} />,
    title: 'Tentukan Titik Koordinat Lokasi',
    desc: 'Tandai lokasi usaha Anda pada peta interaktif dengan mengklik peta, menggeser pin, mengambil GPS perangkat, atau menempelkan koordinat Google Maps melalui tombol "Tentukan Titik Koordinat".',
  },
  {
    step: '04',
    icon: <CheckCircle2 size={22} />,
    title: 'Menunggu Verifikasi Admin Desa',
    desc: 'Setelah dikirim, pengajuan Anda berstatus "Menunggu Verifikasi" di menu UMKM Saya. Admin Desa Pohwates akan meninjau keaslian data usaha warga sebelum menampilkannya di katalog publik.',
  },
  {
    step: '05',
    icon: <Edit3 size={22} />,
    title: 'Kelola & Perbarui Katalog Produk',
    desc: 'Setelah status menjadi Aktif, Anda dapat memperbarui informasi usaha, menambah produk baru, mengubah harga, atau menyesuaikan titik lokasi kapan saja melalui halaman "UMKM Saya".',
  },
];

export default function PanduanPage() {
  const [activeTab, setActiveTab] = useState('umkm');

  const steps = activeTab === 'umkm' ? PANDUAN_UMKM : PANDUAN_PENGUNJUNG;

  return (
    <div style={{ background: 'var(--color-bg-page)', paddingBottom: '64px' }}>
      {/* Header Section */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '48px 0 40px' }}>
        <div className="container" style={{ maxWidth: '920px', textAlign: 'center' }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '14px',
              background: 'var(--color-icon-bg)',
              color: 'var(--color-primary)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 14px',
            }}
          >
            <BookOpen size={26} />
          </div>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: 'var(--color-accent-brown)',
              marginBottom: '6px',
            }}
          >
            PUSAT BANTUAN POHWATESHUB
          </p>
          <h1
            style={{
              fontSize: 'clamp(26px, 4vw, 36px)',
              fontWeight: 800,
              color: 'var(--color-primary)',
              marginBottom: '12px',
            }}
          >
            Panduan Penggunaan Platform
          </h1>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-text-muted)',
              maxWidth: '620px',
              margin: '0 auto 26px',
              lineHeight: 1.6,
            }}
          >
            Ikuti langkah-langkah praktis berikut untuk menjelajahi potensi usaha lokal maupun
            mendaftarkan profil UMKM warga Desa Pohwates secara digital.
          </p>

          {/* Switch Tab Peran */}
          <div
            style={{
              display: 'inline-flex',
              background: '#FFFFFF',
              padding: '6px',
              borderRadius: '12px',
              boxShadow: 'var(--shadow-card)',
              gap: '6px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab('umkm')}
              className={activeTab === 'umkm' ? 'btn btn-primary btn-sm' : 'btn btn-soft btn-sm'}
              style={{ borderRadius: '8px', padding: '10px 18px' }}
            >
              <Store size={16} /> Untuk Pelaku UMKM
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pengunjung')}
              className={activeTab === 'pengunjung' ? 'btn btn-primary btn-sm' : 'btn btn-soft btn-sm'}
              style={{ borderRadius: '8px', padding: '10px 18px' }}
            >
              <Search size={16} /> Untuk Pengunjung &amp; Pembeli
            </button>
          </div>
        </div>
      </section>

      {/* Daftar Langkah */}
      <section className="container" style={{ maxWidth: '920px', paddingTop: '36px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {steps.map((item) => (
            <div
              key={item.step}
              className="card"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '18px',
                padding: '22px 24px',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: 'var(--color-icon-bg)',
                  color: 'var(--color-primary)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--color-accent-brown)',
                    marginBottom: '4px',
                  }}
                >
                  LANGKAH {item.step}
                </div>
                <h2
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: '#111827',
                    marginBottom: '6px',
                  }}
                >
                  {item.title}
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}