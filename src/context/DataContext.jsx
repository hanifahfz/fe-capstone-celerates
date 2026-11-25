import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_UMKM,
  INITIAL_MESSAGES,
} from '../data/mockData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [umkmList, setUmkmList] = useState(INITIAL_UMKM);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  // CRUD UMKM
  const addUmkm = (newUmkm) => {
    const created = {
      ...newUmkm,
      id: Date.now(),
      status: newUmkm.status || 'Verifikasi',
    };
    setUmkmList((prev) => [created, ...prev]);
    return created;
  };

  const updateUmkm = (id, updatedData) => {
    setUmkmList((prev) =>
      prev.map((item) => (Number(item.id) === Number(id) ? { ...item, ...updatedData } : item))
    );
  };

  const deleteUmkm = (id) => {
    setUmkmList((prev) => prev.filter((item) => Number(item.id) !== Number(id)));
  };

  const verifyUmkm = (id) => {
    setUmkmList((prev) =>
      prev.map((item) => (Number(item.id) === Number(id) ? { ...item, status: 'Aktif' } : item))
    );
  };

  // CRUD Kategori
  const addCategory = (nama) => {
    setCategories((prev) => [...prev, { id: Date.now(), nama, icon: 'store' }]);
  };

  const updateCategory = (id, nama) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, nama } : cat))
    );
  };

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  // Pesan Kontak
  const addMessage = ({ nama, email, pesan }) => {
    setMessages((prev) => [
      {
        id: Date.now(),
        nama,
        email,
        pesan,
        archived: false,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const archiveMessage = (id) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, archived: true } : msg))
    );
  };

  return (
    <DataContext.Provider
      value={{
        categories,
        umkmList,
        messages,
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