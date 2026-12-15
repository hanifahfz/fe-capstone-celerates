import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Phone, Mail, ArrowLeft, Edit3 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, isValidPhone, sanitizeInput } from '../../utils/sanitize';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function EditProfilePage() {
  const { user, updateProfile } = useAuth();
  const { refreshData, refreshMyUmkm } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    nama: user?.nama || '',
    noTelepon: user?.noTelepon || user?.no_telepon || '',
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || '',
  });

  useEffect(() => {
    if (user) {
      setForm({
        nama: user.nama || '',
        noTelepon: user.noTelepon || user.no_telepon || '',
        email: user.email || '',
        avatarUrl: user.avatarUrl || '',
      });
    }
  }, [user]);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 5MB.', 'error');
      return;
    }
    setSelectedFile(file);
    setForm((prev) => ({ ...prev, avatarUrl: URL.createObjectURL(file) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.nama.trim()) next.nama = 'Nama lengkap wajib diisi.';
    if (!isValidPhone(form.noTelepon)) next.noTelepon = 'Nomor telepon tidak valid.';
    if (!isValidEmail(form.email)) next.email = 'Format email tidak valid.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('nama', sanitizeInput(form.nama));
      formData.append('no_telepon', sanitizeInput(form.noTelepon));
      formData.append('email', sanitizeInput(form.email));

      if (selectedFile) {
        formData.append('avatar', selectedFile);
      }

      await updateProfile(formData);
      await Promise.all([refreshData(), refreshMyUmkm()]);

      showToast('Profil berhasil diperbarui!');
      navigate('/profil');
    } catch (err) {
      showToast(err.message || 'Gagal memperbarui profil.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '44px', paddingBottom: '64px' }}>
      <div className="card form-card" style={{ maxWidth: '880px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(22px, 3vw, 24px)', fontWeight: 800, marginBottom: '24px' }}>
          Edit Profil
        </h1>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            paddingBottom: '24px',
            borderBottom: '1px solid #E3EFE6',
            marginBottom: '26px',
          }}
        >
          <div style={{ position: 'relative', flexShrink: 0 }}>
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
          <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 24px)', fontWeight: 700 }}>{form.nama}</h2>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '18px' }}>
          Identitas Diri &amp; Kontak
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="grid-2-col">
            <Input
              label="Nama Lengkap"
              icon={<User size={18} />}
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              error={errors.nama}
            />
            <Input
              label="Nomor Telepon"
              icon={<Phone size={18} />}
              value={form.noTelepon}
              onChange={(e) => setForm({ ...form, noTelepon: e.target.value })}
              error={errors.noTelepon}
            />
          </div>

          <div className="half-field-desktop">
            <Input
              label="Alamat Email"
              type="email"
              icon={<Mail size={18} />}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '24px',
            }}
          >
            <Button type="button" variant="grey" onClick={() => navigate('/profil')}>
              <ArrowLeft size={16} /> Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              <Edit3 size={16} /> {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}