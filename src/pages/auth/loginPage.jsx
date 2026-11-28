import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import ForgotPasswordModal from '../../components/ui/ForgotPasswordModal';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [openForgotModal, setOpenForgotModal] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.email) nextErrors.email = 'Email wajib diisi.';
    else if (!isValidEmail(form.email)) nextErrors.email = 'Format email tidak valid.';
    if (!form.password) nextErrors.password = 'Password wajib diisi.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const loggedUser = await login({
        email: sanitizeInput(form.email),
        password: form.password,
      });
      showToast(`Selamat datang kembali, ${loggedUser.nama}!`);
      navigate(loggedUser.role === 'admin' ? '/admin/dashboard' : '/');
    } catch (err) {
      showToast(err.message || 'Gagal login.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-avatar">
          <span style={{ fontWeight: 800, fontSize: '20px' }}>PH</span>
        </div>
        <h1 style={{ textAlign: 'center', fontSize: '26px', fontWeight: 600, marginBottom: '26px' }}>
          Login
        </h1>

        <form onSubmit={handleSubmit} noValidate>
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
            placeholder="Masukkan Password"
            icon={<Lock size={18} />}
            rightLabel={
              <button
                type="button"
                onClick={() => setOpenForgotModal(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-accent-brown)',
                  fontSize: '12px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Lupa Password?
              </button>
            }
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />

          <div style={{ marginTop: '24px' }}>
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Memproses...' : 'Login'}
            </Button>
          </div>
        </form>

        <p style={{ textAlign: 'center', fontSize: '13px', marginTop: '18px' }}>
          Belum Punya Akun?{' '}
          <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
            Register
          </Link>
        </p>

        <div
          style={{
            marginTop: '20px',
            padding: '10px 12px',
            background: 'var(--color-bg-input)',
            borderRadius: '8px',
            fontSize: '12px',
            color: 'var(--color-text-muted)',
          }}
        >
          <strong>Akun Demo:</strong>
          <br />
          User: <code>saputri@gmail.com</code> / <code>password123</code>
          <br />
          Admin: <code>admin@pohwateshub.id</code> / <code>password123</code>
        </div>
      </div>

      <ForgotPasswordModal
        isOpen={openForgotModal}
        onClose={() => setOpenForgotModal(false)}
      />
    </div>
  );
}