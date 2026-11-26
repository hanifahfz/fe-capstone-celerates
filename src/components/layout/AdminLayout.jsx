import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Tags, Mail, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setOpenMenu(false);
    showToast('Sesi admin berakhir.');
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/admin/dashboard" className="brand-link">
            <div className="brand-avatar">PH</div>
            <span>PohwatesHub</span>
          </Link>

          {/* Dropdown Akun Admin */}
          <div className="user-menu-wrapper">
            <button
              type="button"
              className="user-pill-btn"
              onClick={() => setOpenMenu((prev) => !prev)}
            >
              <div className="brand-avatar" style={{ width: 38, height: 38 }}>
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
              <span>Admin</span>
            </button>

            {openMenu && (
              <div className="user-dropdown" onMouseLeave={() => setOpenMenu(false)}>
                <button type="button" className="dropdown-item danger" onClick={handleLogout}>
                  <LogOut size={16} /> Keluar
                </button>
              </div>
            )}
          </div>
        </div>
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