import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: '14px' }}>
              <img
                src={logo}
                alt="Logo PohwatesHub"
                style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }}
              />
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
              <li><Link to="/panduan">Panduan</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/syarat-ketentuan">Syarat &amp; Ketentuan</Link></li>
            </ul>
          </div>
        </div>

        <p style={{ fontSize: '14px', fontWeight: 500 }}>© 2026 PohwatesHub</p>
      </div>
    </footer>
  );
}