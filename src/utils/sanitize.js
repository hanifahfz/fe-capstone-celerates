/**
 * Sanitasi input teks di sisi klien untuk mencegah injeksi script (XSS)
 */
export function sanitizeInput(value) {
  if (typeof value !== 'string') return value;
  return value
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/javascript:/gi, '')
    .trim();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone) {
  return /^[0-9+\-\s]{9,15}$/.test(phone);
}

export function formatWhatsAppUrl(phone, businessName) {
  const cleaned = String(phone || '').replace(/\D/g, '');
  const normalized = cleaned.startsWith('0') ? `62${cleaned.slice(1)}` : cleaned;
  const text = encodeURIComponent(
    `Halo, saya menemukan usaha "${businessName}" di PohwatesHub. Saya tertarik untuk bertanya lebih lanjut.`
  );
  return `https://wa.me/${normalized}?text=${text}`;
}