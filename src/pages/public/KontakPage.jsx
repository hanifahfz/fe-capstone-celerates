import React, { useState } from 'react';
import { Mail, User, Send } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function KontakPage() {
  const { addMessage } = useData();
  const { showToast } = useToast();

  const [form, setForm] = useState({ nama: '', email: '', pesan: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.nama.trim()) next.nama = 'Nama lengkap wajib diisi.';
    if (!form.email.trim()) next.email = 'Alamat email wajib diisi.';
    else if (!isValidEmail(form.email)) next.email = 'Format email tidak valid.';
    if (!form.pesan.trim()) next.pesan = 'Pesan wajib diisi.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addMessage({
      nama: sanitizeInput(form.nama),
      email: sanitizeInput(form.email),
      pesan: sanitizeInput(form.pesan),
    });

    setForm({ nama: '', email: '', pesan: '' });
    showToast('Pesan Anda berhasil dikirim ke pengelola PohwatesHub!');
  };

  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '64px' }}>
      <div className="card" style={{ maxWidth: '880px', margin: '0 auto', padding: '40px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '26px' }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Mail size={22} />
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--color-primary)' }}>
            Hubungi Kami
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Nama Lengkap"
            placeholder="Masukkan Nama"
            tinted
            icon={<User size={18} />}
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            error={errors.nama}
          />

          <Input
            label="Alamat Email"
            type="email"
            placeholder="Masukkan Email"
            tinted
            icon={<Mail size={18} />}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />

          <div className="form-group">
            <label className="form-label">Pesan</label>
            <textarea
              rows={5}
              className="form-control tinted"
              placeholder="Masukkan Pesan"
              value={form.pesan}
              onChange={(e) => setForm({ ...form, pesan: e.target.value })}
            />
            {errors.pesan && <span className="form-error">{errors.pesan}</span>}
          </div>

          <Button type="submit" style={{ marginTop: '8px' }}>
            Kirim Pesan <Send size={16} />
          </Button>
        </form>
      </div>
    </div>
  );
}