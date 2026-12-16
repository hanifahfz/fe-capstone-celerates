import React from 'react';
import { CheckCircle2, XCircle, X } from 'lucide-react';
import Button from './Button';

export default function ConfirmVerifyModal({
  isOpen,
  umkm,
  action = 'verified', // 'verified' | 'rejected'
  loading = false,
  onClose,
  onConfirm,
}) {
  if (!isOpen || !umkm) return null;

  const isApprove = action === 'verified';
  const namaUsaha = umkm.namaUsaha || umkm.nama_usaha || 'UMKM ini';

  return (
    <div
      onClick={!loading ? onClose : undefined}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#FFFFFF',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '420px',
          padding: '24px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.18)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isApprove ? (
              <CheckCircle2 size={22} color="var(--color-primary)" />
            ) : (
              <XCircle size={22} color="var(--color-danger-text, #dc2626)" />
            )}
            <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
              {isApprove ? 'Konfirmasi Verifikasi UMKM' : 'Konfirmasi Penolakan UMKM'}
            </h3>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              padding: '4px',
              color: 'var(--color-text-muted)',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Isi Pesan */}
        <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '22px' }}>
          {isApprove ? (
            <>
              Apakah Anda yakin ingin memverifikasi dan menyetujui{' '}
              <strong style={{ color: '#111827' }}>{namaUsaha}</strong>? Data UMKM ini akan
              langsung tampil di katalog publik PohwatesHub.
            </>
          ) : (
            <>
              Apakah Anda yakin ingin menolak pengajuan{' '}
              <strong style={{ color: '#111827' }}>{namaUsaha}</strong>? UMKM ini tidak akan
              ditampilkan di katalog publik.
            </>
          )}
        </p>

        {/* Tombol Aksi */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button type="button" variant="grey" size="sm" disabled={loading} onClick={onClose}>
            Batal
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={loading}
            onClick={onConfirm}
            style={
              !isApprove
                ? { backgroundColor: 'var(--color-danger-text, #dc2626)', color: '#FFFFFF' }
                : undefined
            }
          >
            {loading
              ? 'Memproses...'
              : isApprove
              ? 'Ya, Verifikasi'
              : 'Ya, Tolak'}
          </Button>
        </div>
      </div>
    </div>
  );
}