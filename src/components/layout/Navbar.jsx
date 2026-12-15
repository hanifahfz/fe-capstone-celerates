import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { User, Store, PlusCircle, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import logo from '../../assets/logo.png';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { myUmkm } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);
  const [openMobileNav, setOpenMobileNav] = useState(false);

  const isAdmin = user?.role === 'admin';
  const hasUmkm = user?.role === 'user' && Boolean(myUmkm);

  const handleLogout = () => {
    logout();
    setOpenMenu(false);
    setOpenMobileNav(false);
    showToast('Berhasil keluar dari akun.');
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link
          to={isAdmin ? '/admin/dashboard' : '/'}
          className="brand-link"
          onClick={() => setOpenMobileNav(false)}
        >
          <img
            src={logo}
            alt="Logo PohwatesHub"
            style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }}
          />
          <span>PohwatesHub</span>
        </Link>

        {/* Menu Navigasi Desktop (Non-Admin) */}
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

        <div className="navbar-actions">
          {!user ? (
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          ) : (
            <div className="user-menu-wrapper">
              <button
                type="button"
                className="user-pill-btn"
                onClick={() => {
                  setOpenMenu((prev) => !prev);
                  setOpenMobileNav(false);
                }}
              >
                <div className="brand-avatar" style={{ width: 36, height: 36 }}>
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
                <span className="user-pill-name">{isAdmin ? 'Admin' : user.nama}</span>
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

          {/* Tombol Hamburger Mobile (Non-Admin) */}
          {!isAdmin && (
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Buka Menu Navigasi"
              onClick={() => {
                setOpenMobileNav((prev) => !prev);
                setOpenMenu(false);
              }}
            >
              {openMobileNav ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </div>

      {/* Drawer Navigasi Mobile */}
      {!isAdmin && openMobileNav && (
        <nav className="mobile-nav-drawer">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setOpenMobileNav(false)}
          >
            Beranda
          </NavLink>
          <NavLink
            to="/umkm"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setOpenMobileNav(false)}
          >
            UMKM
          </NavLink>
          <NavLink
            to="/tentang"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setOpenMobileNav(false)}
          >
            Tentang
          </NavLink>
          <NavLink
            to="/kontak"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setOpenMobileNav(false)}
          >
            Kontak
          </NavLink>
        </nav>
      )}
    </header>
  );
}