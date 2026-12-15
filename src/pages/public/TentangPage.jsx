import React from 'react';
import dokumentasiUmkm from '../../assets/dokumentasi-umkm.jpg';
import avatarDefault from '../../assets/avatar-default.jpg';

const TEAM_MEMBERS = [
  { nama: "Hanifah Kurnia Fa'izah", role: 'UI/UX Designer' },
  { nama: 'Eka Rizqi Romadhon', role: 'Coder' },
];

export default function TentangPage() {
  return (
    <div>
      <section style={{ background: 'var(--color-bg-hero)', padding: 'clamp(36px, 5vw, 64px) 0' }}>
        <div className="container hero-grid">
          <div>
            <h1
              style={{
                fontSize: 'clamp(26px, 3.8vw, 40px)',
                fontWeight: 800,
                color: 'var(--color-primary)',
                lineHeight: 1.2,
                marginBottom: '18px',
              }}
            >
              Membangun Kemandirian Ekonomi Warga Melalui Digitalisasi UMKM Pohwates
            </h1>
            <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', lineHeight: 1.65 }}>
              Portal ini hadir untuk mengatasi keterbatasan pemasaran UMKM secara konvensional.
              Melalui platform ini, kami berupaya memperluas jangkauan pemasaran dengan
              menghubungkan UMKM desa secara langsung kepada konsumen, baik dari dalam maupun luar
              daerah, tanpa melalui rantai perantara yang panjang.
            </p>
          </div>

          <div
            style={{
              height: 'clamp(210px, 32vw, 310px)',
              borderRadius: '18px',
              background: 'var(--color-placeholder)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <img
              src={dokumentasiUmkm}
              alt="Dokumentasi UMKM Desa Pohwates"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: '48px', paddingBottom: '64px' }}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: 'clamp(24px, 3vw, 30px)',
            fontWeight: 800,
            color: 'var(--color-primary)',
            marginBottom: '32px',
          }}
        >
          Tim Pengembang
        </h2>

        <div
          className="grid-2-col"
          style={{
            maxWidth: '680px',
            margin: '0 auto',
          }}
        >
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.nama}
              className="card"
              style={{ textAlign: 'center', padding: '34px 22px' }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: '50%',
                  background: 'var(--color-placeholder)',
                  margin: '0 auto 20px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={avatarDefault}
                  alt={member.nama}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, marginBottom: '12px' }}>
                {member.nama}
              </h3>
              <span className="badge-green">{member.role}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}