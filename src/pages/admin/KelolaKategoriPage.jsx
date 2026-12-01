import React, { useState, useMemo } from 'react';
import { Plus, Search, Edit3, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { sanitizeInput } from '../../utils/sanitize';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import Pagination from '../../components/ui/Pagination';

export default function KelolaKategoriPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | 'delete'
  const [activeCat, setActiveCat] = useState(null);
  const [namaInput, setNamaInput] = useState('');

  const itemsPerPage = 5;

  const filtered = useMemo(
    () =>
      categories.filter((c) => c.nama.toLowerCase().includes(search.toLowerCase())),
    [categories, search]
  );

  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openAdd = () => {
    setNamaInput('');
    setActiveCat(null);
    setModalMode('add');
  };

  const openEdit = (cat) => {
    setNamaInput(cat.nama);
    setActiveCat(cat);
    setModalMode('edit');
  };

  const openDelete = (cat) => {
    setActiveCat(cat);
    setModalMode('delete');
  };

  const handleSave = (e) => {
    e.preventDefault();
    const clean = sanitizeInput(namaInput);
    if (!clean) {
      showToast('Nama kategori tidak boleh kosong.', 'error');
      return;
    }
    if (modalMode === 'add') {
      addCategory(clean);
      showToast(`Kategori "${clean}" berhasil ditambahkan.`);
    } else if (modalMode === 'edit' && activeCat) {
      updateCategory(activeCat.id, clean);
      showToast(`Kategori berhasil diperbarui menjadi "${clean}".`);
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!activeCat) return;
    deleteCategory(activeCat.id);
    showToast(`Kategori "${activeCat.nama}" dihapus.`);
    setModalMode(null);
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '22px',
        }}
      >
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--color-primary)' }}>
          Daftar Kategori UMKM
        </h1>
        <Button onClick={openAdd}>
          <Plus size={18} /> Tambah Kategori
        </Button>
      </div>

      <div className="card" style={{ padding: '16px 20px', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '14px' }}>
          <div className="input-wrapper">
            <span className="input-icon">
              <Search size={18} />
            </span>
            <input
              type="text"
              className="form-control tinted with-icon"
              placeholder="Cari nama kategori"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <Button onClick={() => setCurrentPage(1)}>Cari</Button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '80px' }}>No</th>
              <th>Nama Kategori</th>
              <th style={{ textAlign: 'right', paddingRight: '56px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((cat, idx) => (
              <tr key={cat.id}>
                <td>{String((currentPage - 1) * itemsPerPage + idx + 1).padStart(2, '0')}</td>
                <td style={{ fontWeight: 500 }}>{cat.nama}</td>
                <td>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <Button variant="soft" size="sm" onClick={() => openEdit(cat)}>
                      <Edit3 size={15} /> Edit
                    </Button>
                    <Button variant="danger-soft" size="sm" onClick={() => openDelete(cat)}>
                      <Trash2 size={15} /> Hapus
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filtered.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        label="Kategori"
      />

      {/* Modal Tambah / Edit Kategori */}
      <Modal
        isOpen={modalMode === 'add' || modalMode === 'edit'}
        onClose={() => setModalMode(null)}
        title={modalMode === 'add' ? 'Tambah Kategori Baru' : 'Edit Kategori'}
      >
        <form onSubmit={handleSave}>
          <Input
            label="Nama Kategori"
            placeholder="Contoh: Kuliner"
            value={namaInput}
            onChange={(e) => setNamaInput(e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <Button type="button" variant="grey" onClick={() => setModalMode(null)}>
              Batal
            </Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Hapus Kategori */}
      <Modal
        isOpen={modalMode === 'delete'}
        onClose={() => setModalMode(null)}
        title="Hapus Kategori"
      >
        <p style={{ fontSize: '14px', marginBottom: '20px' }}>
          Yakin ingin menghapus kategori <strong>{activeCat?.nama}</strong>?
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button variant="grey" onClick={() => setModalMode(null)}>
            Batal
          </Button>
          <Button variant="danger-soft" onClick={handleDelete}>
            Hapus
          </Button>
        </div>
      </Modal>
    </div>
  );
}