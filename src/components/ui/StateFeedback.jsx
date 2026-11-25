import React from 'react';
import { Loader2, FolderOpen } from 'lucide-react';

export function LoadingSpinner({ text = 'Memuat halaman...' }) {
  return (
    <div style={{ padding: '80px 20px', textAlign: 'center', color: 'var(--color-primary)' }}>
      <Loader2 size={36} style={{ animation: 'spin 1s linear infinite', marginBottom: '12px' }} />
      <p style={{ fontWeight: 500 }}>{text}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function EmptyState({ title = 'Data tidak ditemukan', description, action }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '56px 24px' }}>
      <FolderOpen size={44} color="#546358" style={{ marginBottom: '12px' }} />
      <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>{title}</h3>
      {description && (
        <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '18px' }}>
          {description}
        </p>
      )}
      {action}
    </div>
  );
}