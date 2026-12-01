import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Phone, Mail, ArrowLeft, Edit3 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, isValidPhone, sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function EditProfilePage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: user?.nama || '',
    noTelepon: user?.noTelepon || '',
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [errors, setErrors] = useState({});

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 5MB.', 'error');
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, avatarUrl: previewUrl }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.nama.trim()) next.nama = 'Nama lengkap wajib diisi.';
    if (!isValidPhone(form.noTelepon)) next.noTelepon = 'Nomor telepon tidak valid.';
    if (!isValidEmail(form.email)) next.email = 'Format email tidak valid.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    await updateProfile({
      nama: sanitizeInput(form.nama),
      noTelepon: sanitizeInput(form.noTelepon),
      email: sanitizeInput(form.email),
      avatarUrl: form.avatarUrl,
    });

    showToast('Profil berhasil diperbarui!');
    navigate('/profil');
  };

  return (
    <div className="container" style={{ paddingTop: '52px', paddingBottom: '64px' }}>
      <div className="card" style={{ maxWidth: '880px', margin: '0 auto', padding: '38px 44px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px' }}>Edit Profil</h1>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '22px',
            paddingBottom: '24px',
            borderBottom: '1px solid #E3EFE6',
            marginBottom: '26px',
          }}
        >
          <div style={{ position: 'relative' }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: '50%',
                background: 'var(--color-placeholder)',
                overflow: 'hidden',
                display: 'grid',
                placeItems: 'center',
                fontSize: '28px',
                fontWeight: 700,
              }}
            >
              {form.avatarUrl ? (
                <img
                  src={form.avatarUrl}
                  alt={form.nama}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                form.nama?.charAt(0).toUpperCase()
              )}
            </div>
            <label
              style={{
                position: 'absolute',
                bottom: 0,
                right: -4,
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: 'var(--color-accent-brown)',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
              title="Ubah Foto Profil"
            >
              <Camera size={15} />
              <input
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleAvatarChange}
                style={{ display: 'none' }}
              />
            </label>
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 700 }}>{form.nama}</h2>
        </div>

        <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '18px' }}>
          Identitas Diri &amp; Kontak
        </h3>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <Input
              label="Nama Lengkap"
              tinted
              icon={<User size={18} />}
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              error={errors.nama}
            />
            <Input
              label="Nomor Telepon"
              tinted
              icon={<Phone size={18} />}
              value={form.noTelepon}
              onChange={(e) => setForm({ ...form, noTelepon: e.target.value })}
              error={errors.noTelepon}
            />
          </div>

          <div style={{ maxWidth: '50%' }}>
            <Input
              label="Alamat Email"
              type="email"
              tinted
              icon={<Mail size={18} />}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '14px', marginTop: '24px' }}>
            <Button type="button" variant="grey" onClick={() => navigate('/profil')}>
              <ArrowLeft size={16} /> Batal
            </Button>
            <Button type="submit">
              <Edit3 size={16} /> Simpan Perubahan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}