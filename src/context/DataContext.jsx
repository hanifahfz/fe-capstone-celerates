import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api, { API_BASE_URL } from '../services/api';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

const resolveImageUrl = (url) => {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('blob:') ||
    url.startsWith('data:')
  ) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${API_BASE_URL}${cleanPath}`;
};

// Cek properti 'data' agar nilai null tidak jatuh ke res.data
const extractData = (res) => (res.data && 'data' in res.data ? res.data.data : res.data);

const extractArray = (payload, keys = []) => {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== 'object') return [];
  for (const key of keys) {
    if (Array.isArray(payload[key])) return payload[key];
  }
  return [];
};

const extractError = (err, fallback) => {
  const resData = err.response?.data;
  const list = resData?.details || resData?.errors;
  if (Array.isArray(list) && list.length > 0) {
    return list[0].message || list[0];
  }
  return resData?.message || fallback;
};

const normalizeProduct = (p) => {
  if (!p) return null;
  const rawFotoUrl = p.rawFotoUrl ?? p.foto_url ?? '';
  return {
    ...p,
    id: p.id,
    nama: p.nama || '',
    harga: Number(p.harga) || 0,
    satuan: p.satuan || '',
    deskripsi: p.deskripsi || '',
    rawFotoUrl,
    fotoUrl: resolveImageUrl(rawFotoUrl || p.fotoUrl || ''),
  };
};

const normalizeUmkm = (item) => {
  if (!item || !item.id) return null;
  const rawProducts = Array.isArray(item.produk)
    ? item.produk
    : Array.isArray(item.products)
    ? item.products
    : [];

  return {
    ...item,
    id: item.id,
    userId: item.userId ?? item.user_id,
    namaUsaha: item.namaUsaha || item.nama_usaha || item.nama || '',
    pemilik: item.pemilik || item.nama_pemilik || item.owner_name || '',
    kategori: item.kategori || item.nama_kategori || item.category_name || '',
    kategoriId: item.kategoriId ?? item.kategori_id ?? item.category_id,
    deskripsi: item.deskripsi || '',
    nomorWa: item.nomorWa || item.nomor_wa || item.no_wa || item.no_telepon || '',
    dusun: item.dusun || '',
    alamatLengkap: item.alamatLengkap || item.alamat_lengkap || item.alamat || '',
    fotoUrl: resolveImageUrl(
      item.fotoUrl || item.foto_url || item.foto_usaha || item.foto || item.image_url || ''
    ),
    latitude: item.latitude ?? '-7.16025',
    longitude: item.longitude ?? '112.05068',
    status: item.status || 'Verifikasi',
    produk: rawProducts.map(normalizeProduct).filter(Boolean),
  };
};

const normalizeMessage = (msg) => {
  if (!msg) return msg;
  return {
    ...msg,
    archived: Boolean(msg.archived ?? msg.is_archived ?? false),
    createdAt: msg.createdAt || msg.created_at || '',
  };
};

export function DataProvider({ children }) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [categories, setCategories] = useState([]);
  const [umkmList, setUmkmList] = useState([]);
  const [myUmkm, setMyUmkm] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const umkmEndpoint = isAdmin ? '/admin/umkm' : '/umkm';
      const [catRes, umkmRes] = await Promise.all([
        api.get('/categories'),
        api.get(umkmEndpoint),
      ]);

      const catData = extractArray(extractData(catRes), ['categories', 'items']);
      const umkmData = extractArray(extractData(umkmRes), ['umkm', 'items'])
        .map(normalizeUmkm)
        .filter(Boolean);

      setCategories(catData);
      setUmkmList(umkmData);
    } catch (err) {
      console.error('Gagal mengambil data awal:', err);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  const fetchMyUmkm = useCallback(async () => {
    if (!user || isAdmin) {
      setMyUmkm(null);
      return;
    }
    try {
      const res = await api.get('/umkm/me');
      const payload = extractData(res);
      const raw = Array.isArray(payload) ? payload[0] : payload?.umkm || payload;
      setMyUmkm(normalizeUmkm(raw));
    } catch {
      setMyUmkm(null);
    }
  }, [user, isAdmin]);

  const fetchMessages = useCallback(async () => {
    if (!isAdmin) {
      setMessages([]);
      return;
    }
    try {
      const res = await api.get('/admin/messages');
      const msgData = extractArray(extractData(res), ['messages', 'items']).map(normalizeMessage);
      setMessages(msgData);
    } catch (err) {
      console.error('Gagal mengambil pesan admin:', err);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchPublicData();
  }, [fetchPublicData]);

  useEffect(() => {
    fetchMyUmkm();
  }, [fetchMyUmkm]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  // CRUD UMKM
  const addUmkm = async (newUmkm) => {
    try {
      const res = await api.post('/umkm', newUmkm);
      const created = normalizeUmkm(extractData(res));
      if (created) {
        setUmkmList((prev) => [created, ...prev]);
        if (!isAdmin) {
          setMyUmkm(created);
        }
      }
      return created;
    } catch (err) {
      throw new Error(extractError(err, 'Gagal menambahkan UMKM.'));
    }
  };

  const updateUmkm = async (id, updatedData) => {
    try {
      const res = await api.put(`/umkm/${id}`, updatedData);
      const updated = normalizeUmkm(extractData(res));
      if (updated) {
        setUmkmList((prev) =>
          prev.map((item) => (String(item.id) === String(id) ? { ...item, ...updated } : item))
        );
        if (myUmkm && String(myUmkm.id) === String(id)) {
          setMyUmkm((prev) => ({ ...prev, ...updated }));
        }
      }
      return updated;
    } catch (err) {
      throw new Error(extractError(err, 'Gagal memperbarui UMKM.'));
    }
  };

  const deleteUmkm = async (id) => {
    try {
      await api.delete(`/admin/umkm/${id}`);
      setUmkmList((prev) => prev.filter((item) => String(item.id) !== String(id)));
    } catch (err) {
      throw new Error(extractError(err, 'Gagal menghapus UMKM.'));
    }
  };

  const verifyUmkm = async (id) => {
    try {
      const res = await api.patch(`/admin/umkm/${id}/verify`);
      const updated = normalizeUmkm(extractData(res));
      setUmkmList((prev) =>
        prev.map((item) =>
          String(item.id) === String(id)
            ? { ...item, ...updated, status: updated?.status || 'Aktif' }
            : item
        )
      );
      return updated;
    } catch (err) {
      throw new Error(extractError(err, 'Gagal memverifikasi UMKM.'));
    }
  };

  // CRUD Kategori
  const addCategory = async (nama) => {
    try {
      const res = await api.post('/categories', { nama });
      const created = extractData(res);
      setCategories((prev) => [...prev, created]);
      return created;
    } catch (err) {
      throw new Error(extractError(err, 'Gagal menambahkan kategori.'));
    }
  };

  const updateCategory = async (id, nama) => {
    try {
      const res = await api.put(`/categories/${id}`, { nama });
      const updated = extractData(res);
      setCategories((prev) =>
        prev.map((cat) => (String(cat.id) === String(id) ? { ...cat, ...updated } : cat))
      );
      return updated;
    } catch (err) {
      throw new Error(extractError(err, 'Gagal memperbarui kategori.'));
    }
  };

  const deleteCategory = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      setCategories((prev) => prev.filter((cat) => String(cat.id) !== String(id)));
    } catch (err) {
      throw new Error(extractError(err, 'Gagal menghapus kategori.'));
    }
  };

  // Pesan Kontak
  const addMessage = async ({ nama, email, pesan }) => {
    try {
      const res = await api.post('/messages', { nama, email, pesan });
      const created = normalizeMessage(extractData(res));
      setMessages((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      throw new Error(extractError(err, 'Gagal mengirim pesan.'));
    }
  };

  const archiveMessage = async (id) => {
    try {
      await api.patch(`/admin/messages/${id}/archive`, { archived: true });
      setMessages((prev) =>
        prev.map((msg) => (String(msg.id) === String(id) ? { ...msg, archived: true } : msg))
      );
    } catch (err) {
      throw new Error(extractError(err, 'Gagal mengarsipkan pesan.'));
    }
  };

  return (
    <DataContext.Provider
      value={{
        categories,
        umkmList,
        myUmkm,
        messages,
        loading,
        refreshData: fetchPublicData,
        refreshMyUmkm: fetchMyUmkm,
        refreshMessages: fetchMessages,
        addUmkm,
        updateUmkm,
        deleteUmkm,
        verifyUmkm,
        addCategory,
        updateCategory,
        deleteCategory,
        addMessage,
        archiveMessage,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);