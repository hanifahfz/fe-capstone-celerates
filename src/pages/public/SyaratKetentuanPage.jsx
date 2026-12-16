import React from 'react';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Lock,
  Scale,
} from 'lucide-react';

const SECTIONS = [
  {
    icon: <FileText size={20} />,
    title: '1. Ketentuan Umum',
    items: [
      'PohwatesHub merupakan platform direktori dan sistem informasi UMKM berbasis web yang dikelola untuk mendukung digitalisasi ekonomi masyarakat Desa Pohwates, Kecamatan Kepohbaru, Kabupaten Bojonegoro.',
      'Dengan mengakses, mendaftar akun, atau menggunakan layanan di PohwatesHub, pengguna dianggap telah membaca, memahami, dan menyetujui seluruh Syarat & Ketentuan yang berlaku.',
    ],
  },
  {
    icon: <CheckCircle2 size={20} />,
    title: '2. Syarat Pendaftaran Pelaku UMKM',
    items: [
      'Pendaftar merupakan warga Desa Pohwates atau pelaku usaha yang menjalankan kegiatan usahanya secara nyata di wilayah Desa Pohwates (Dusun Pohwates, Kenting, Clingur, atau Wirosobo).',
      'Setiap satu akun pengguna hanya diperbolehkan mendaftarkan 1 (satu) profil UMKM yang sah.',
      'Pelaku usaha wajib mengisi informasi dengan jujur dan akurat, meliputi nama usaha, nama pemilik, kategori usaha, deskripsi, alamat lengkap, titik koordinat lokasi, serta nomor WhatsApp aktif.',
    ],
  },
  {
    icon: <ShieldCheck size={20} />,
    title: '3. Kepatuhan Konten, Foto, dan Produk',
    items: [
      'Foto usaha dan foto produk yang diunggah harus merupakan dokumentasi asli milik pelaku usaha yang bersangkutan, berformat JPG/PNG (maksimal 5MB), serta tidak melanggar hak cipta pihak lain.',
      'Pelaku UMKM dilarang mencantumkan produk atau jasa yang melanggar hukum Republik Indonesia, mengandung unsur penipuan, maupun konten yang bertentangan dengan norma kesusilaan.',
    ],
  },
  {
    icon: <Scale size={20} />,
    title: '4. Verifikasi dan Hak Moderasi Admin Desa',
    items: [
      'Seluruh pendaftaran UMKM baru akan melalui tahap peninjauan ("Menunggu Verifikasi Admin") sebelum dipublikasikan pada katalog umum.',
      'Administrator Desa Pohwates berhak menunda, meminta perbaikan data, menonaktifkan, atau menghapus profil UMKM apabila ditemukan ketidaksesuaian domisili, informasi palsu, maupun laporan penyalahgunaan.',
    ],
  },
  {
    icon: <AlertCircle size={20} />,
    title: '5. Batasan Tanggung Jawab Transaksi',
    items: [
      'PohwatesHub berperan sebagai media informasi, promosi digital, dan penghubung langsung antara pengunjung dengan pelaku UMKM melalui tautan WhatsApp.',
      'Seluruh proses komunikasi, kesepakatan harga, pembayaran, pengiriman, maupun kualitas barang dan jasa sepenuhnya menjadi tanggung jawab antara pembeli dan pemilik UMKM yang bersangkutan.',
    ],
  },
  {
    icon: <Lock size={20} />,
    title: '6. Privasi dan Perlindungan Data',
    items: [
      'Informasi profil usaha, alamat dusun, titik koordinat peta, dan nomor WhatsApp usaha ditampilkan secara publik guna mempermudah calon pembeli menghubungi pelaku UMKM.',
      'Data kredensial akun seperti kata sandi disimpan secara terenkripsi dan tidak dibagikan kepada pihak ketiga di luar kepentingan pengelolaan layanan PohwatesHub.',
    ],
  },
];

export default function SyaratKetentuanPage() {
  return (
    <div style={{ background: 'var(--color-bg-page)', paddingBottom: '64px' }}>
      {/* Header */}
      <section style={{ background: 'var(--color-bg-hero)', padding: '48px 0 40px' }}>
        <div className="container" style={{ maxWidth: '880px', textAlign: 'center' }}>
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
            <ShieldCheck size={26} />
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
            KEBIJAKAN &amp; ATURAN PENGGUNAAN
          </p>
          <h1
            style={{
              fontSize: 'clamp(26px, 4vw, 36px)',
              fontWeight: 800,
              color: 'var(--color-primary)',
              marginBottom: '12px',
            }}
          >
            Syarat &amp; Ketentuan
          </h1>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--color-text-muted)',
              maxWidth: '620px',
              margin: '0 auto 12px',
              lineHeight: 1.6,
            }}
          >
            Ketentuan ini mengatur tata cara penggunaan platform, pendaftaran data usaha warga,
            serta tanggung jawab pengguna di ekosistem digital PohwatesHub.
          </p>
          <span className="badge-green" style={{ fontSize: '12px' }}>
            Pembaruan Terakhir: Desember 2026
          </span>
        </div>
      </section>

      {/* Isi Pasal */}
      <section className="container" style={{ maxWidth: '880px', paddingTop: '36px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {SECTIONS.map((sec) => (
            <div key={sec.title} className="card" style={{ padding: '24px 26px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '10px',
                    background: 'var(--color-icon-bg)',
                    color: 'var(--color-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  {sec.icon}
                </div>
                <h2
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                    margin: 0,
                  }}
                >
                  {sec.title}
                </h2>
              </div>

              <ul
                style={{
                  margin: 0,
                  paddingLeft: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  fontSize: '14px',
                  color: 'var(--color-text-main)',
                  lineHeight: 1.65,
                }}
              >
                {sec.items.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}