import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const DEFAULT_USERS = [
  {
    id: 1,
    nama: 'Admin Pohwates',
    noTelepon: '081200001111',
    email: 'admin@pohwateshub.id',
    password: 'password123',
    role: 'admin',
    avatarUrl: '',
  },
  {
    id: 2,
    nama: 'Saputri',
    noTelepon: '081122334455',
    email: 'saputri@gmail.com',
    password: 'password123',
    role: 'user',
    avatarUrl: '',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState(DEFAULT_USERS);

  const login = async ({ email, password }) => {
    const found = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      throw new Error('Email atau password tidak sesuai.');
    }
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    return safeUser;
  };

  const register = async ({ nama, noTelepon, email, password }) => {
    const exists = registeredUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('Email sudah terdaftar. Silakan login.');
    }
    const newUser = {
      id: Date.now(),
      nama,
      noTelepon,
      email,
      password,
      role: 'user',
      avatarUrl: '',
    };
    setRegisteredUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  const updateProfile = async (updatedFields) => {
    const updatedUser = { ...user, ...updatedFields };
    setUser(updatedUser);
    setRegisteredUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? { ...u, ...updatedFields } : u))
    );
    return updatedUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);