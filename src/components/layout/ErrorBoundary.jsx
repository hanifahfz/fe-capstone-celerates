import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
          <div className="card" style={{ maxWidth: '460px', textAlign: 'center' }}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '10px' }}>
              Terjadi Kesalahan Tampilan
            </h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px', fontSize: '14px' }}>
              Sistem mengalami kendala sementara saat memuat komponen. Silakan muat ulang halaman.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}