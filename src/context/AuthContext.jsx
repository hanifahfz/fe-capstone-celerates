import React, { createContext, useContext, useState } from 'react';
import api, { API_BASE_URL } from '../services/api';

const AuthContext = createContext(null);

const resolveImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${API_BASE_URL}${cleanPath}`;
};

const normalizeUser = (rawUser) => {
  if (!rawUser) return null;
  return {
    ...rawUser,
    noTelepon: rawUser.noTelepon || rawUser.no_telepon || '',
    avatarUrl: resolveImageUrl(
      rawUser.avatarUrl || rawUser.avatar_url || rawUser.avatar || rawUser.foto || ''
    ),
  };
};

const extractErrorMessage = (err, fallback) => {
  const resData = err.response?.data;
  const list = resData?.details || resData?.errors;
  if (Array.isArray(list) && list.length > 0) {
    return list[0].message || list[0];
  }
  return resData?.message || fallback;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? normalizeUser(JSON.parse(savedUser)) : null;
    } catch {
      return null;
    }
  });

  const login = async ({ email, password }) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const payload = res.data?.data ?? res.data;
      const token = payload.token;
      const loggedUser = normalizeUser(payload.user);

      if (token) localStorage.setItem('token', token);
      if (loggedUser) {
        localStorage.setItem('user', JSON.stringify(loggedUser));
        setUser(loggedUser);
      }

      return loggedUser;
    } catch (err) {
      throw new Error(extractErrorMessage(err, 'Email atau password tidak sesuai.'));
    }
  };

  const register = async ({ nama, noTelepon, email, password }) => {
    try {
      const res = await api.post('/auth/register', {
        nama,
        no_telepon: noTelepon || '',
        email,
        password,
      });
      return res.data?.data ?? res.data;
    } catch (err) {
      throw new Error(extractErrorMessage(err, 'Gagal mendaftar. Silakan coba lagi.'));
    }
  };

  const updateProfile = async (updatedFields) => {
    try {
      const payload =
        updatedFields instanceof FormData
          ? updatedFields
          : {
              ...updatedFields,
              ...(updatedFields.noTelepon !== undefined && {
                no_telepon: updatedFields.noTelepon,
              }),
            };

      const res = await api.put('/users/profile', payload);
      const rawUpdated =
        res.data?.data?.user ||
        res.data?.data ||
        res.data?.user ||
        (updatedFields instanceof FormData ? user : { ...user, ...updatedFields });

      const updatedUser = normalizeUser({ ...user, ...rawUpdated });

      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      throw new Error(extractErrorMessage(err, 'Gagal memperbarui profil.'));
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);