import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: '14px' }}>
              <div className="brand-avatar">PH</div>
              <span style={{ fontSize: '20px', fontWeight: 700 }}>PohwatesHub</span>
            </div>
            <p style={{ fontSize: '14px', maxWidth: '300px', color: 'var(--color-text-main)' }}>
              Portal direktori digital promosi potensi usaha mikro, kecil, dan menengah warga Desa
              Pohwates, Kec. Kepohbaru, Bojonegoro.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Layanan</h4>
            <ul className="footer-list">
              <li>Senin-Kamis: 08.00 - 15.00</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Jelajahi</h4>
            <ul className="footer-list">
              <li><Link to="/">Beranda</Link></li>
              <li><Link to="/umkm">UMKM</Link></li>
              <li><Link to="/tentang">Tentang</Link></li>
              <li><Link to="/kontak">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Pusat Bantuan</h4>
            <ul className="footer-list">
              <li><Link to="/tentang">Panduan</Link></li>
              <li><Link to="/kontak">FAQ</Link></li>
              <li><Link to="/tentang">Syarat &amp; Ketentuan</Link></li>
            </ul>
          </div>
        </div>

        <p style={{ fontSize: '14px', fontWeight: 500 }}>© 2026 PohwatesHub</p>
      </div>
    </footer>
  );
}