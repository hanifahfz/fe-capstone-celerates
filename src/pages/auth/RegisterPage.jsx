import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, MessageSquare, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, isValidPhone, sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import logo from '../../assets/logo.png';

export default function RegisterPage() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: '',
    noTelepon: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.nama.trim()) nextErrors.nama = 'Nama lengkap wajib diisi.';
    if (!form.noTelepon.trim()) nextErrors.noTelepon = 'Nomor telepon wajib diisi.';
    else if (!isValidPhone(form.noTelepon)) nextErrors.noTelepon = 'Nomor telepon tidak valid.';
    if (!form.email.trim()) nextErrors.email = 'Email wajib diisi.';
    else if (!isValidEmail(form.email)) nextErrors.email = 'Format email tidak valid.';
    if (!form.password || form.password.length < 6)
      nextErrors.password = 'Password minimal 6 karakter.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        nama: sanitizeInput(form.nama),
        noTelepon: sanitizeInput(form.noTelepon),
        email: sanitizeInput(form.email),
        password: form.password,
      });
      showToast('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      showToast(err.message || 'Registrasi gagal.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-avatar" style={{ overflow: 'hidden', background: 'transparent' }}>
          <img
            src={logo}
            alt="Logo PohwatesHub"
            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
          />
        </div>
        <h1 style={{ textAlign: 'center', fontSize: '26px', fontWeight: 600, marginBottom: '24px' }}>
          Register
        </h1>

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Nama"
            placeholder="Masukkan Nama"
            icon={<User size={18} />}
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            error={errors.nama}
          />
          <Input
            label="No Telepon"
            placeholder="Masukkan No Telepon"
            icon={<MessageSquare size={18} />}
            value={form.noTelepon}
            onChange={(e) => setForm({ ...form, noTelepon: e.target.value })}
            error={errors.noTelepon}
          />
          <Input
            label="Email"
            type="email"
            placeholder="Masukkan Email"
            icon={<Mail size={18} />}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Minimal 6 karakter"
            icon={<Lock size={18} />}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />

          <div style={{ marginTop: '24px' }}>
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Mendaftarkan...' : 'Register'}
            </Button>
          </div>
        </form>

        <p style={{ textAlign: 'center', fontSize: '13px', marginTop: '18px' }}>
          Punya Akun?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}