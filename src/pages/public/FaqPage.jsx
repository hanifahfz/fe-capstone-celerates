import React, { useMemo, useState } from 'react';
import {
  HelpCircle,
  Search,
  ChevronDown,
} from 'lucide-react';

const FAQ_ITEMS = [
  {
    id: 1,
    category: 'Umum',
    question: 'Apa itu PohwatesHub?',
    answer:
      'PohwatesHub adalah portal informasi dan direktori digital resmi untuk mendata, memperkenalkan, dan mempromosikan Usaha Mikro, Kecil, dan Menengah (UMKM) milik warga Desa Pohwates, Kecamatan Kepohbaru, Kabupaten Bojonegoro.',
  },
  {
    id: 2,
    category: 'Umum',
    question: 'Apakah pendaftaran UMKM di PohwatesHub dikenakan biaya?',
    answer:
      'Tidak. Seluruh layanan pendaftaran akun, pembuatan profil usaha, pencantuman katalog produk, hingga pemetaan lokasi di PohwatesHub sepenuhnya gratis untuk pelaku UMKM warga Desa Pohwates.',
  },
  {
    id: 3,
    category: 'Pendaftaran UMKM',
    question: 'Siapa saja yang boleh mendaftarkan usaha di PohwatesHub?',
    answer:
      'Pelaku usaha mikro, kecil, maupun menengah yang berdomisili atau menjalankan kegiatan usahanya di wilayah Desa Pohwates (meliputi Dusun Pohwates, Dusun Kenting, Dusun Clingur, dan Dusun Wirosobo).',
  },
  {
    id: 4,
    category: 'Pendaftaran UMKM',
    question: 'Berapa banyak UMKM yang bisa didaftarkan dalam satu akun?',
    answer:
      'Setiap satu akun pengguna (role User) dapat mendaftarkan maksimal 1 (satu) profil UMKM utama, namun di dalamnya Anda dapat menambahkan hingga 20 produk atau layanan yang berbeda.',
  },
  {
    id: 5,
    category: 'Pendaftaran UMKM',
    question: 'Bagaimana cara mengisi titik koordinat peta jika saya tidak hafal angka Latitude dan Longitude?',
    answer:
      'Anda memiliki tiga pilihan mudah: (1) Klik langsung lokasi usaha pada peta atau geser pin merah, (2) Klik "Ambil Lokasi Saat Ini" saat berada di tempat usaha, atau (3) Salin koordinat dari Google Maps lalu tempelkan ke modal "Tentukan Titik Koordinat".',
  },
  {
    id: 6,
    category: 'Verifikasi & Akun',
    question: 'Mengapa UMKM yang baru saya daftarkan belum muncul di halaman Beranda atau Katalog?',
    answer:
      'Setiap pengajuan UMKM baru akan berstatus "Menunggu Verifikasi Admin" terlebih dahulu. Admin Desa Pohwates akan memeriksa kebenaran data dan domisili usaha warga. Begitu disetujui (status Aktif), profil usaha Anda otomatis tampil di katalog publik.',
  },
  {
    id: 7,
    category: 'Verifikasi & Akun',
    question: 'Bagaimana jika saya lupa kata sandi akun saya?',
    answer:
      'Pada halaman Masuk (Login), klik tautan "Lupa Kata Sandi?", masukkan alamat email yang terdaftar, lalu ikuti instruksi pengiriman kode verifikasi (OTP) untuk membuat kata sandi baru.',
  },
  {
    id: 8,
    category: 'Transaksi & Kontak',
    question: 'Apakah pembeli bisa langsung membayar atau checkout di dalam website ini?',
    answer:
      'PohwatesHub berfungsi sebagai etalase informasi dan penghubung langsung. Untuk pemesanan, negosiasi harga, maupun metode pembayaran dan pengiriman, pembeli diarahkan langsung ke nomor WhatsApp pemilik UMKM.',
  },
];

const CATEGORIES = ['Semua', 'Umum', 'Pendaftaran UMKM', 'Verifikasi & Akun', 'Transaksi & Kontak'];

export default function FaqPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [openId, setOpenId] = useState(1);

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, selectedCategory]);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div style={{ background: 'var(--color-bg-page)', paddingBottom: '64px' }}>
      {/* Header */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '48px 0 40px' }}>
        <div className="container" style={{ maxWidth: '860px', textAlign: 'center' }}>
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
            <HelpCircle size={26} />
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
            PERTANYAAN UMUM (FAQ)
          </p>
          <h1
            style={{
              fontSize: 'clamp(26px, 4vw, 36px)',
              fontWeight: 800,
              color: 'var(--color-primary)',
              marginBottom: '12px',
            }}
          >
            Pertanyaan yang Sering Diajukan
          </h1>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-text-muted)',
              maxWidth: '580px',
              margin: '0 auto 24px',
              lineHeight: 1.6,
            }}
          >
            Temukan jawaban cepat seputar pendaftaran UMKM, proses verifikasi admin desa, hingga
            cara menghubungi pelaku usaha di PohwatesHub.
          </p>

          {/* Kolom Pencarian */}
          <div style={{ maxWidth: '520px', margin: '0 auto' }}>
            <div className="input-wrapper">
              <span className="input-icon">
                <Search size={18} />
              </span>
              <input
                type="text"
                className="form-control with-icon"
                placeholder="Cari pertanyaan (misal: verifikasi, gratis, koordinat)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ background: '#FFFFFF' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Akordeon */}
      <section className="container" style={{ maxWidth: '860px', paddingTop: '32px' }}>
        {/* Filter Pills */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '24px',
            justifyContent: 'center',
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={active ? 'btn btn-primary btn-sm' : 'btn btn-soft btn-sm'}
                style={{ borderRadius: '999px', padding: '8px 16px' }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* List FAQ */}
        {filteredFaqs.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '36px 20px' }}>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '12px' }}>
              Tidak ditemukan pertanyaan yang cocok dengan kata kunci <strong>"{search}"</strong>.
            </p>
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => {
                setSearch('');
                setSelectedCategory('Semua');
              }}
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="card"
                  style={{
                    padding: 0,
                    overflow: 'hidden',
                    border: isOpen
                      ? '1.5px solid var(--color-primary)'
                      : '1.5px solid transparent',
                    transition: 'border-color 0.2s ease',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: 'var(--color-accent-brown)',
                          marginBottom: '4px',
                        }}
                      >
                        {item.category.toUpperCase()}
                      </span>
                      <div
                        style={{
                          fontSize: '16px',
                          fontWeight: 700,
                          color: isOpen ? 'var(--color-primary)' : '#111827',
                          lineHeight: 1.4,
                        }}
                      >
                        {item.question}
                      </div>
                    </div>

                    <ChevronDown
                      size={20}
                      color="var(--color-primary)"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 22px 20px',
                        fontSize: '14px',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.7,
                        borderTop: '1px solid #EEF4F0',
                        paddingTop: '14px',
                      }}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}