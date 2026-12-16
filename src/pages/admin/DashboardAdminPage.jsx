import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  SlidersHorizontal,
  CheckCircle2,
  Eye,
  Edit3,
  Trash2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Pagination from '../../components/ui/Pagination';

export default function DashboardAdminPage() {
  const { umkmList, messages, verifyUmkm, deleteUmkm } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [verifyTarget, setVerifyTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  const itemsPerPage = 5;

  const menungguVerifikasiCount = umkmList.filter((u) => u.status === 'Verifikasi').length;
  const activeMessagesCount = messages.filter((m) => !m.archived).length;

  const kategoriTerpopuler = useMemo(() => {
    const counts = {};
    umkmList.forEach((u) => {
      if (u.kategori) {
        counts[u.kategori] = (counts[u.kategori] || 0) + 1;
      }
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';
  }, [umkmList]);

  const filteredData = useMemo(() => {
    return umkmList.filter((item) => {
      const matchName =
        !search.trim() || item.namaUsaha.toLowerCase().includes(search.toLowerCase());
      const matchStatus = !statusFilter || item.status === statusFilter;
      return matchName && matchStatus;
    });
  }, [umkmList, search, statusFilter]);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const confirmVerify = async () => {
    if (!verifyTarget) return;
    setProcessingId(verifyTarget.id);
    try {
      await verifyUmkm(verifyTarget.id);
      showToast(`UMKM "${verifyTarget.namaUsaha}" berhasil diverifikasi menjadi Aktif.`);
      setVerifyTarget(null);
    } catch (err) {
      showToast(err.message || 'Gagal memverifikasi UMKM.', 'error');
    } finally {
      setProcessingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setProcessingId(deleteTarget.id);
    try {
      await deleteUmkm(deleteTarget.id);
      showToast(`Data "${deleteTarget.namaUsaha}" telah dihapus.`);
      setDeleteTarget(null);
      if (paginatedData.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      }
    } catch (err) {
      showToast(err.message || 'Gagal menghapus data UMKM.', 'error');
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      {/* Welcome Card */}
      <div className="card" style={{ marginBottom: '26px' }}>
        <h1 style={{ fontSize: 'clamp(22px, 3vw, 26px)', fontWeight: 800, marginBottom: '8px' }}>
          Selamat Datang, Admin
        </h1>
        <p style={{ fontSize: '14px', maxWidth: '580px' }}>
          Kelola data pelaku usaha, verifikasi pendaftaran baru, dan perbarui katalog produk UMKM
          Desa Pohwates secara terpadu.
        </p>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid-4-col" style={{ marginBottom: '34px' }}>
        <div className="card" style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '12px' }}>TOTAL UMKM</div>
          <div style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 700 }}>{umkmList.length}</div>
        </div>

        <div className="card" style={{ padding: '20px 24px' }}>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--color-accent-brown)',
              marginBottom: '12px',
            }}
          >
            MENUNGGU VERIFIKASI
          </div>
          <div
            style={{
              fontSize: 'clamp(24px, 3vw, 32px)',
              fontWeight: 700,
              color: 'var(--color-accent-brown)',
            }}
          >
            {menungguVerifikasiCount}
          </div>
        </div>

        <div className="card" style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '12px' }}>
            KATEGORI TERPOPULER
          </div>
          <div style={{ fontSize: 'clamp(22px, 2.5vw, 28px)', fontWeight: 700 }}>
            {kategoriTerpopuler}
          </div>
        </div>

        <div className="card" style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '12px' }}>PESAN MASUK</div>
          <div style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 700 }}>
            {activeMessagesCount}
          </div>
        </div>
      </div>

      {/* Header Tabel Daftar Data UMKM */}
      <div className="section-header-row" style={{ marginBottom: '18px' }}>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 26px)', fontWeight: 800, color: 'var(--color-primary)' }}>
          Daftar Data UMKM
        </h2>
        <Link to="/daftar-umkm" className="btn btn-primary">
          <Plus size={18} /> Tambah UMKM
        </Link>
      </div>

      {/* Search & Status Filter */}
      <div className="card" style={{ padding: '16px 20px', marginBottom: '20px' }}>
        <div className="filter-grid-admin">
          <div className="input-wrapper">
            <span className="input-icon">
              <Search size={18} />
            </span>
            <input
              type="text"
              className="form-control with-icon"
              placeholder="Cari nama UMKM"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="input-wrapper">
            <span className="input-icon">
              <SlidersHorizontal size={18} />
            </span>
            <select
              className="form-control with-icon"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Verifikasi">Verifikasi</option>
            </select>
          </div>

          <Button onClick={() => setCurrentPage(1)}>Cari</Button>
        </div>
      </div>

      {/* Tabel Data UMKM */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '64px' }}>No</th>
              <th>Nama UMKM</th>
              <th>Status</th>
              <th style={{ textAlign: 'right', paddingRight: '24px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '32px', color: '#546358' }}>
                  Belum ada data UMKM.
                </td>
              </tr>
            ) : (
              paginatedData.map((item, idx) => {
                const rowNumber = String((currentPage - 1) * itemsPerPage + idx + 1).padStart(
                  2,
                  '0'
                );
                const isProcessing = String(processingId) === String(item.id);

                return (
                  <tr key={item.id}>
                    <td>{rowNumber}</td>
                    <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{item.namaUsaha}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        style={{
                          color:
                            item.status === 'Verifikasi'
                              ? 'var(--color-accent-brown)'
                              : 'var(--color-text-main)',
                          fontWeight: 500,
                        }}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        {item.status === 'Verifikasi' && (
                          <Button
                            variant="peach"
                            size="sm"
                            disabled={isProcessing}
                            onClick={() => setVerifyTarget(item)}
                            style={{
                              backgroundColor: '#F0AE74',
                              color: '#7A3810',
                              fontWeight: 600,
                            }}
                          >
                            <CheckCircle2 size={16} strokeWidth={2.2} /> Verifikasi
                          </Button>
                        )}
                        <Link to={`/umkm/${item.id}`} className="btn btn-primary btn-sm">
                          <Eye size={15} /> Detail
                        </Link>
                        <Link to={`/edit-umkm/${item.id}`} className="btn btn-soft btn-sm">
                          <Edit3 size={15} /> Edit
                        </Link>
                        <Button
                          variant="danger-soft"
                          size="sm"
                          disabled={isProcessing}
                          onClick={() => setDeleteTarget(item)}
                        >
                          <Trash2 size={15} /> Hapus
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filteredData.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        label="Data UMKM"
      />

      {/* Modal Konfirmasi Verifikasi */}
      <Modal
        isOpen={Boolean(verifyTarget)}
        onClose={() => {
          if (!processingId) setVerifyTarget(null);
        }}
        title="Konfirmasi Verifikasi UMKM"
      >
        <p style={{ fontSize: '14px', marginBottom: '20px' }}>
          Apakah Anda yakin ingin memverifikasi data <strong>{verifyTarget?.namaUsaha}</strong>?
          Status UMKM akan berubah menjadi <strong>Aktif</strong> dan tampil di katalog publik.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button
            variant="grey"
            disabled={Boolean(processingId)}
            onClick={() => setVerifyTarget(null)}
          >
            Batal
          </Button>
          <Button
            disabled={Boolean(processingId)}
            onClick={confirmVerify}
          >
            <CheckCircle2 size={16} />{' '}
            {processingId ? 'Memverifikasi...' : 'Ya, Verifikasi'}
          </Button>
        </div>
      </Modal>

      {/* Modal Konfirmasi Hapus */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => {
          if (!processingId) setDeleteTarget(null);
        }}
        title="Konfirmasi Hapus UMKM"
      >
        <p style={{ fontSize: '14px', marginBottom: '20px' }}>
          Apakah Anda yakin ingin menghapus data <strong>{deleteTarget?.namaUsaha}</strong>?
          Tindakan ini tidak dapat dibatalkan.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button
            variant="grey"
            disabled={Boolean(processingId)}
            onClick={() => setDeleteTarget(null)}
          >
            Batal
          </Button>
          <Button
            variant="danger-soft"
            disabled={Boolean(processingId)}
            onClick={confirmDelete}
          >
            {processingId ? 'Menghapus...' : 'Hapus Data'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}