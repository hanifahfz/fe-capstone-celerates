import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import AdminLayout from '../components/layout/AdminLayout';
import { LoadingSpinner } from '../components/ui/StateFeedback';
import PanduanPage from '../pages/public/PanduanPage';
import FaqPage from '../pages/public/FaqPage';
import SyaratKetentuanPage from '../pages/public/SyaratKetentuanPage';

// Lazy Loading setiap halaman untuk Fast Page Rendering
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));

const BerandaPage = lazy(() => import('../pages/public/BerandaPage'));
const UmkmListPage = lazy(() => import('../pages/public/UmkmListPage'));
const DetailUmkmPage = lazy(() => import('../pages/public/DetailUmkmPage'));
const TentangPage = lazy(() => import('../pages/public/TentangPage'));
const KontakPage = lazy(() => import('../pages/public/KontakPage'));
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage'));

const ProfilePage = lazy(() => import('../pages/user/ProfilePage'));
const EditProfilePage = lazy(() => import('../pages/user/EditProfilePage'));
const UmkmSayaPage = lazy(() => import('../pages/user/UmkmSayaPage'));
const DaftarUmkmPage = lazy(() => import('../pages/user/DaftarUmkmPage'));
const EditUmkmPage = lazy(() => import('../pages/user/EditUmkmPage'));

const DashboardAdminPage = lazy(() => import('../pages/admin/DashboardAdminPage'));
const KelolaKategoriPage = lazy(() => import('../pages/admin/KelolaKategoriPage'));
const KontakPesanPage = lazy(() => import('../pages/admin/KontakPesanPage'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Halaman Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Halaman Publik dengan Footer */}
        <Route element={<PublicLayout hideFooter={false} />}>
          <Route path="/" element={<BerandaPage />} />
          <Route path="/umkm" element={<UmkmListPage />} />
          <Route path="/umkm/:id" element={<DetailUmkmPage />} />
          <Route path="/tentang" element={<TentangPage />} />
          <Route path="/kontak" element={<KontakPage />} />
          <Route path="/panduan" element={<PanduanPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/syarat-ketentuan" element={<SyaratKetentuanPage />} />
        </Route>

        {/* Halaman User tanpa Footer */}
        <Route element={<PublicLayout hideFooter={true} />}>
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/profil/edit" element={<EditProfilePage />} />
          <Route path="/umkm-saya" element={<UmkmSayaPage />} />
          <Route path="/daftar-umkm" element={<DaftarUmkmPage />} />
          <Route path="/edit-umkm/:id" element={<EditUmkmPage />} />
        </Route>

        {/* Halaman Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<DashboardAdminPage />} />
          <Route path="kategori" element={<KelolaKategoriPage />} />
          <Route path="pesan" element={<KontakPesanPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}