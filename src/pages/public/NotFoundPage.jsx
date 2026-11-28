import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <div className="card" style={{ maxWidth: '460px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '56px', fontWeight: 800, color: 'var(--color-primary)' }}>404</h1>
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
          Halaman Tidak Ditemukan
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '22px' }}>
          Tautan yang Anda tuju tidak tersedia atau telah dipindahkan.
        </p>
        <Link to="/" className="btn btn-primary">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}