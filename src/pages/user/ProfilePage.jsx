import React from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Contact, User, Phone, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="container" style={{ paddingTop: '52px', paddingBottom: '64px' }}>
      <div className="card" style={{ maxWidth: '880px', margin: '0 auto', padding: '38px 44px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px' }}>Profil Saya</h1>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '26px',
            borderBottom: '1px solid #E3EFE6',
            marginBottom: '26px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: '50%',
                background: 'var(--color-placeholder)',
                overflow: 'hidden',
                display: 'grid',
                placeItems: 'center',
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--color-primary)',
              }}
            >
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.nama}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                user?.nama?.charAt(0).toUpperCase()
              )}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 700 }}>{user?.nama}</h2>
          </div>

          <Link to="/profil/edit" className="btn btn-primary">
            <Edit3 size={16} /> Edit Profil
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Contact size={18} />
          </div>
          <h3 style={{ fontSize: '19px', fontWeight: 700 }}>Informasi Kontak &amp; Akun</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px' }}>
          <div
            style={{
              background: 'var(--color-bg-input)',
              padding: '20px',
              borderRadius: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  background: '#BEE3C7',
                  color: 'var(--color-primary)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <User size={18} />
              </span>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Nama Lengkap</span>
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700 }}>{user?.nama}</div>
          </div>

          <div
            style={{
              background: 'var(--color-bg-input)',
              padding: '20px',
              borderRadius: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  background: 'var(--color-accent-peach)',
                  color: 'var(--color-accent-peach-text)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Phone size={18} />
              </span>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>No Telepon</span>
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700 }}>{user?.noTelepon || '-'}</div>
          </div>

          <div
            style={{
              background: 'var(--color-bg-input)',
              padding: '20px',
              borderRadius: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  background: '#BEE3C7',
                  color: 'var(--color-primary)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Mail size={18} />
              </span>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Email</span>
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700 }}>{user?.email}</div>
          </div>
        </div>
      </div>
    </div>
  );
}