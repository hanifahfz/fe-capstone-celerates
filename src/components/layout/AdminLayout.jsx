import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Tags, Mail, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import logo from '../../assets/logo.png';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);
  const [openMobileNav, setOpenMobileNav] = useState(false);

  const handleLogout = () => {
    logout();
    setOpenMenu(false);
    setOpenMobileNav(false);
    showToast('Sesi admin berakhir.');
    navigate('/login');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        maxWidth: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <header className="navbar admin-navbar">
        <div className="navbar-inner">
          <Link
            to="/admin/dashboard"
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

          <div className="navbar-actions">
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
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.nama || 'Admin'}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    (user?.nama || 'A').charAt(0).toUpperCase()
                  )}
                </div>
                <span className="user-pill-name">Admin</span>
              </button>

              {openMenu && (
                <div className="user-dropdown" onMouseLeave={() => setOpenMenu(false)}>
                  <button type="button" className="dropdown-item danger" onClick={handleLogout}>
                    <LogOut size={16} /> Keluar
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Buka Menu Admin"
              onClick={() => {
                setOpenMobileNav((prev) => !prev);
                setOpenMenu(false);
              }}
            >
              {openMobileNav ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Drawer Navigasi Mobile Admin */}
        {openMobileNav && (
          <nav className="mobile-nav-drawer">
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpenMobileNav(false)}
            >
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink
              to="/admin/kategori"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpenMobileNav(false)}
            >
              <Tags size={18} /> Kelola Kategori
            </NavLink>
            <NavLink
              to="/admin/pesan"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpenMobileNav(false)}
            >
              <Mail size={18} /> Kontak Pesan
            </NavLink>
          </nav>
        )}
      </header>

      <div className="admin-shell">
        <aside className="admin-sidebar">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink
            to="/admin/kategori"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Tags size={18} /> Kelola Kategori
          </NavLink>
          <NavLink
            to="/admin/pesan"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Mail size={18} /> Kontak Pesan
          </NavLink>
        </aside>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}