import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { User, Store, PlusCircle, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { umkmList } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  const isAdmin = user?.role === 'admin';

  // Cek apakah user biasa sudah punya UMKM
  const hasUmkm =
    user?.role === 'user' &&
    umkmList.some(
      (item) => Number(item.userId) === Number(user.id) || item.pemilik === user.nama
    );

  const handleLogout = () => {
    logout();
    setOpenMenu(false);
    showToast('Berhasil keluar dari akun.');
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={isAdmin ? '/admin/dashboard' : '/'} className="brand-link">
          <div className="brand-avatar">PH</div>
          <span>PohwatesHub</span>
        </Link>

        {/* Sembunyikan menu navbar user jika sedang login sebagai Admin */}
        {!isAdmin && (
          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Beranda
            </NavLink>
            <NavLink to="/umkm" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              UMKM
            </NavLink>
            <NavLink to="/tentang" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Tentang
            </NavLink>
            <NavLink to="/kontak" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Kontak
            </NavLink>
          </nav>
        )}

        <div>
          {!user ? (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          ) : (
            <div className="user-menu-wrapper">
              <button
                type="button"
                className="user-pill-btn"
                onClick={() => setOpenMenu((prev) => !prev)}
              >
                <div className="brand-avatar" style={{ width: 38, height: 38 }}>
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.nama}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    user.nama?.charAt(0).toUpperCase()
                  )}
                </div>
                <span>{isAdmin ? 'Admin' : user.nama}</span>
              </button>

              {openMenu && (
                <div className="user-dropdown" onMouseLeave={() => setOpenMenu(false)}>
                  {!isAdmin && (
                    <>
                      <Link
                        to="/profil"
                        className="dropdown-item"
                        onClick={() => setOpenMenu(false)}
                      >
                        <User size={16} /> Profil Saya
                      </Link>
                      <Link
                        to="/umkm-saya"
                        className="dropdown-item"
                        onClick={() => setOpenMenu(false)}
                      >
                        <Store size={16} /> UMKM Saya
                      </Link>
                      {!hasUmkm && (
                        <Link
                          to="/daftar-umkm"
                          className="dropdown-item"
                          onClick={() => setOpenMenu(false)}
                        >
                          <PlusCircle size={16} /> Daftarkan UMKM
                        </Link>
                      )}
                    </>
                  )}
                  <button type="button" className="dropdown-item danger" onClick={handleLogout}>
                    <LogOut size={16} /> Keluar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}