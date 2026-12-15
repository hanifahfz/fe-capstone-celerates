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
  const [modalMode, setModalMode] = useState(null);
  const [activeCat, setActiveCat] = useState(null);
  const [namaInput, setNamaInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const itemsPerPage = 5;

  const filtered = useMemo(
    () =>
      categories.filter((c) =>
        (c.nama || '').toLowerCase().includes(search.toLowerCase())
      ),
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
    setNamaInput(cat.nama || '');
    setActiveCat(cat);
    setModalMode('edit');
  };

  const openDelete = (cat) => {
    setActiveCat(cat);
    setModalMode('delete');
  };

  const closeModal = () => {
    if (submitting) return;
    setModalMode(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const clean = sanitizeInput(namaInput);
    if (!clean) {
      showToast('Nama kategori tidak boleh kosong.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      if (modalMode === 'add') {
        await addCategory(clean);
        showToast(`Kategori "${clean}" berhasil ditambahkan.`);
      } else if (modalMode === 'edit' && activeCat) {
        await updateCategory(activeCat.id, clean);
        showToast(`Kategori berhasil diperbarui menjadi "${clean}".`);
      }
      setModalMode(null);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan kategori.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!activeCat) return;

    setSubmitting(true);
    try {
      await deleteCategory(activeCat.id);
      showToast(`Kategori "${activeCat.nama}" berhasil dihapus.`);
      setModalMode(null);
      if (paginated.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      }
    } catch (err) {
      showToast(err.message || 'Gagal menghapus kategori.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      <div className="section-header-row" style={{ marginBottom: '22px' }}>
        <h1 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, color: 'var(--color-primary)' }}>
          Daftar Kategori UMKM
        </h1>
        <Button onClick={openAdd}>
          <Plus size={18} /> Tambah Kategori
        </Button>
      </div>

      <div className="card" style={{ padding: '16px 20px', marginBottom: '20px' }}>
        <div className="filter-grid-search">
          <div className="input-wrapper">
            <span className="input-icon">
              <Search size={18} />
            </span>
            <input
              type="text"
              className="form-control with-icon"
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
              <th style={{ width: '64px' }}>No</th>
              <th>Nama Kategori</th>
              <th style={{ textAlign: 'right', paddingRight: '24px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '32px', color: '#546358' }}>
                  Belum ada data kategori.
                </td>
              </tr>
            ) : (
              paginated.map((cat, idx) => (
                <tr key={cat.id}>
                  <td>{String((currentPage - 1) * itemsPerPage + idx + 1).padStart(2, '0')}</td>
                  <td style={{ fontWeight: 500 }}>{cat.nama}</td>
                  <td>
                    <div className="table-actions">
                      <Button variant="soft" size="sm" onClick={() => openEdit(cat)}>
                        <Edit3 size={15} /> Edit
                      </Button>
                      <Button variant="danger-soft" size="sm" onClick={() => openDelete(cat)}>
                        <Trash2 size={15} /> Hapus
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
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
        onClose={closeModal}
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
            <Button type="button" variant="grey" disabled={submitting} onClick={closeModal}>
              Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Hapus Kategori */}
      <Modal
        isOpen={modalMode === 'delete'}
        onClose={closeModal}
        title="Hapus Kategori"
      >
        <p style={{ fontSize: '14px', marginBottom: '20px' }}>
          Yakin ingin menghapus kategori <strong>{activeCat?.nama}</strong>?
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button variant="grey" disabled={submitting} onClick={closeModal}>
            Batal
          </Button>
          <Button variant="danger-soft" disabled={submitting} onClick={handleDelete}>
            {submitting ? 'Menghapus...' : 'Hapus'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}