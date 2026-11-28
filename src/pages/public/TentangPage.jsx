import React from 'react';

const TEAM_MEMBERS = [
  { nama: "Hanifah Kurnia Fa'izah", role: 'Project Manager' },
  { nama: 'Billy Bayhakhi', role: 'UI & UX Designer' },
  { nama: 'Eka Rizqi Romadhon', role: 'Coder' },
];

export default function TentangPage() {
  return (
    <div>
      <section style={{ background: 'var(--color-bg-hero)', padding: '64px 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '40px',
                fontWeight: 800,
                color: 'var(--color-primary)',
                lineHeight: 1.2,
                marginBottom: '18px',
              }}
            >
              Membangun Kemandirian Ekonomi Warga Melalui Digitalisasi UMKM Pohwates
            </h1>
            <p style={{ fontSize: '16px', lineHeight: 1.65 }}>
              Portal ini hadir untuk mengatasi keterbatasan pemasaran UMKM secara konvensional.
              Melalui platform ini, kami berupaya memperluas jangkauan pemasaran dengan
              menghubungkan UMKM desa secara langsung kepada konsumen, baik dari dalam maupun luar
              daerah, tanpa melalui rantai perantara yang panjang.
            </p>
          </div>

          <div
            style={{
              height: '310px',
              borderRadius: '18px',
              background: 'var(--color-placeholder)',
              display: 'grid',
              placeItems: 'center',
              color: '#546358',
              fontWeight: 600,
            }}
          >
            <span>Dokumentasi UMKM Desa Pohwates</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: '56px 28px' }}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: '30px',
            fontWeight: 800,
            color: 'var(--color-primary)',
            marginBottom: '36px',
          }}
        >
          Tim Pengembang
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '28px',
            maxWidth: '940px',
            margin: '0 auto',
          }}
        >
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.nama}
              className="card"
              style={{ textAlign: 'center', padding: '36px 24px' }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  background: 'var(--color-placeholder)',
                  margin: '0 auto 22px',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '26px',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                }}
              >
                {member.nama.charAt(0)}
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, marginBottom: '14px' }}>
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