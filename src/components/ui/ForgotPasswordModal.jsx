import React, { useState } from 'react';
import { X, Mail, KeyRound, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { isValidEmail } from '../../utils/sanitize';
import api from '../../services/api';
import Input from './Input';
import Button from './Button';

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const { showToast } = useToast();
  const [step, setStep] = useState(1); // 1: Email, 2: Verifikasi Kode, 3: Password Baru
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  if (!isOpen) return null;

  const resetAndClose = () => {
    if (loading || resending) return;
    setStep(1);
    setEmail('');
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
    onClose();
  };

  const getErrorMessage = (err, fallback) =>
    err.response?.data?.message || err.message || fallback;

  // Step 1: Kirim Kode OTP ke Email
  const handleSendEmail = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      showToast('Masukkan alamat email yang valid.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/forgot-password', { email: cleanEmail });
      setEmail(cleanEmail);
      showToast(res.data?.message || `Kode verifikasi telah dikirim ke ${cleanEmail}.`);
      setStep(2);
    } catch (err) {
      showToast(getErrorMessage(err, 'Gagal mengirim kode verifikasi.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  // Kirim Ulang OTP di Step 2
  const handleResendOtp = async () => {
    if (resending || loading) return;
    setResending(true);
    try {
      const res = await api.post('/auth/forgot-password', { email });
      showToast(res.data?.message || 'Kode verifikasi baru telah dikirim ulang ke email Anda.');
    } catch (err) {
      showToast(getErrorMessage(err, 'Gagal mengirim ulang kode.'), 'error');
    } finally {
      setResending(false);
    }
  };

  // Step 2: Verifikasi Kode OTP ke Backend
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const cleanOtp = otp.trim();
    if (cleanOtp.length < 6) {
      showToast('Masukkan 6 digit kode verifikasi.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', {
        email,
        otp: cleanOtp,
      });
      showToast(res.data?.message || 'Kode berhasil diverifikasi! Silakan buat password baru.');
      setStep(3);
    } catch (err) {
      showToast(getErrorMessage(err, 'Kode verifikasi salah atau sudah kedaluwarsa.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Simpan Password Baru
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast('Password baru minimal 6 karakter.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Konfirmasi password tidak cocok.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/reset-password', {
        email,
        otp: otp.trim(),
        newPassword,
      });
      showToast(res.data?.message || 'Password berhasil diperbarui! Silakan login kembali.');
      setStep(1);
      setEmail('');
      setOtp('');
      setNewPassword('');
      setConfirmPassword('');
      onClose();
    } catch (err) {
      showToast(getErrorMessage(err, 'Gagal memperbarui password.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={resetAndClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(15, 23, 42, 0.55)',
        backdropFilter: 'blur(3px)',
        display: 'grid',
        placeItems: 'center',
        padding: '16px',
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '440px',
          position: 'relative',
          padding: '28px',
        }}
      >
        {/* Tombol Tutup */}
        <button
          type="button"
          onClick={resetAndClose}
          disabled={loading || resending}
          aria-label="Tutup modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            cursor: loading || resending ? 'not-allowed' : 'pointer',
            color: 'var(--color-text-muted)',
          }}
        >
          <X size={20} />
        </button>

        {/* Step 1: Kirim Email */}
        {step === 1 && (
          <form onSubmit={handleSendEmail}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>
              Lupa Password?
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              Masukkan email akun Anda. Kami akan mengirimkan 6 digit kode verifikasi untuk mengatur
              ulang password.
            </p>

            <Input
              label="Email Terdaftar"
              type="email"
              placeholder="nama@email.com"
              icon={<Mail size={18} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '20px',
              }}
            >
              <Button type="button" variant="grey" disabled={loading} onClick={resetAndClose}>
                Batal
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Mengirim...' : 'Kirim Kode'}
              </Button>
            </div>
          </form>
        )}

        {/* Step 2: Verifikasi Kode OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>
              Verifikasi Kode
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              Masukkan 6 digit kode verifikasi yang telah dikirim ke <strong>{email}</strong>. Cek
              folder Spam jika belum muncul di kotak masuk.
            </p>

            <Input
              label="Kode Verifikasi (OTP)"
              type="text"
              placeholder="Masukkan 6 digit kode"
              icon={<KeyRound size={18} />}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            />

            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '18px' }}>
              Belum menerima kode?{' '}
              <button
                type="button"
                disabled={resending || loading}
                onClick={handleResendOtp}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  cursor: resending || loading ? 'not-allowed' : 'pointer',
                  padding: 0,
                  opacity: resending ? 0.6 : 1,
                }}
              >
                {resending ? 'Mengirim ulang...' : 'Kirim Ulang'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <Button
                type="button"
                variant="grey"
                disabled={loading || resending}
                onClick={() => {
                  setOtp('');
                  setStep(1);
                }}
              >
                <ArrowLeft size={16} /> Kembali
              </Button>
              <Button type="submit" disabled={loading || resending}>
                {loading ? 'Memverifikasi...' : 'Verifikasi'}
              </Button>
            </div>
          </form>
        )}

        {/* Step 3: Buat Password Baru */}
        {step === 3 && (
          <form onSubmit={handleResetPassword}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>
              Buat Password Baru
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              Silakan masukkan password baru untuk akun <strong>{email}</strong>.
            </p>

            <Input
              label="Password Baru"
              type="password"
              placeholder="Minimal 6 karakter"
              icon={<Lock size={18} />}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <Input
              label="Konfirmasi Password Baru"
              type="password"
              placeholder="Ulangi password baru"
              icon={<Lock size={18} />}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '20px',
              }}
            >
              <Button type="button" variant="grey" disabled={loading} onClick={resetAndClose}>
                Batal
              </Button>
              <Button type="submit" disabled={loading}>
                <CheckCircle2 size={16} /> {loading ? 'Menyimpan...' : 'Simpan Password'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}