# PohwatesHub — Frontend

**PohwatesHub** adalah platform web direktori dan pemetaan UMKM untuk **Desa Pohwates, Kec. Kepohbaru, Kab. Bojonegoro**. Aplikasi ini memudahkan warga dan pengunjung menemukan profil usaha lokal, melihat lokasi usaha pada peta interaktif, serta membantu pelaku UMKM dan Admin mengelola data usaha secara terpusat.

---

## Tech Stack

- **Framework & Build Tool:** React.js + Vite
- **Routing:** React Router DOM
- **Styling:** Modular Vanilla CSS (CSS Variables)
- **Ikon:** Lucide React
- **Peta Interaktif:** Leaflet & React-Leaflet (OpenStreetMap)
- **State Management:** React Context API (`AuthContext`, `DataContext`, `ToastContext`)

---

## Fitur Utama

### 1. Halaman Publik
- **Beranda:** Informasi ringkas Desa Pohwates, kategori populer, dan daftar UMKM unggulan.
- **Katalog UMKM:** Pencarian dan filter UMKM berdasarkan kategori maupun dusun.
- **Detail UMKM:** Informasi lengkap usaha, kontak, galeri, serta titik lokasi peta.
- **Tentang & Kontak:** Profil platform dan formulir pengiriman pesan ke Admin Desa.

### 2. Autentikasi
- **Login & Register:** Validasi form dengan pemisahan peran (`user` dan `admin`).

### 3. Dashboard Pelaku UMKM (User)
- **Profil Saya & Edit Profil:** Pengelolaan data akun dan foto profil.
- **UMKM Saya:** Melihat status dan detail usaha yang dimiliki.
- **Daftar & Edit UMKM:** Formulir pengajuan/pembaruan data usaha lengkap dengan pemilih koordinat peta interaktif (*drag & click marker*).

### 4. Dashboard Admin
- **Dashboard Admin:** Ringkasan statistik dan pengelolaan seluruh data UMKM.
- **Kelola Kategori:** Manajemen kategori usaha (tambah, ubah, hapus).
- **Kontak Pesan:** Daftar pesan masuk dari halaman Kontak.

---

## Struktur Folder

```text
src/
├── assets/               # Aset gambar & media statis
├── components/
│   ├── layout/           # Navbar, Footer, PublicLayout, AdminLayout
│   └── ui/               # Button, Input, MapComponents, ForgotPasswordModal, dll.
├── context/              # AuthContext, DataContext, ToastContext
├── data/                 # Data simulasi lokal (mockData.js)
├── pages/
│   ├── admin/            # DashboardAdmin, KelolaKategori, KontakPesan
│   ├── auth/             # LoginPage, RegisterPage
│   ├── public/           # Beranda, UmkmList, DetailUmkm, Tentang, Kontak, NotFound
│   └── user/             # Profile, EditProfile, UmkmSaya, DaftarUmkm, EditUmkm
├── routes/               # Konfigurasi rute (AppRoutes.jsx)
├── styles/               # Global CSS & CSS Variables
├── utils/                # Helper sanitasi & validasi input
├── App.jsx
└── main.jsx