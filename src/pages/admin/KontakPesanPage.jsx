import React, { useState } from 'react';
import { Archive } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Pagination from '../../components/ui/Pagination';

export default function KontakPesanPage() {
  const { messages, archiveMessage } = useData();
  const { showToast } = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMsg, setSelectedMsg] = useState(null);
  const itemsPerPage = 5;

  const activeMessages = messages.filter((m) => !m.archived);
  const paginated = activeMessages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleArchive = (id) => {
    archiveMessage(id);
    showToast('Pesan berhasil diarsipkan.');
  };

  return (
    <div>
      <h1
        style={{
          fontSize: '28px',
          fontWeight: 800,
          color: 'var(--color-primary)',
          marginBottom: '24px',
        }}
      >
        Daftar Pesan Masuk
      </h1>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '70px' }}>No</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Isi Pesan</th>
              <th style={{ textAlign: 'right', paddingRight: '32px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '32px', color: '#546358' }}>
                  Belum ada pesan masuk baru.
                </td>
              </tr>
            ) : (
              paginated.map((msg, idx) => (
                <tr key={msg.id}>
                  <td>{String((currentPage - 1) * itemsPerPage + idx + 1).padStart(2, '0')}</td>
                  <td>{msg.nama}</td>
                  <td>{msg.email}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => setSelectedMsg(msg)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '14px',
                      }}
                    >
                      {msg.pesan.length > 48 ? `${msg.pesan.slice(0, 48)}...` : msg.pesan}
                    </button>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Button variant="soft" size="sm" onClick={() => handleArchive(msg.id)}>
                      <Archive size={15} /> Archive
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={activeMessages.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        label="Pesan"
      />

      <Modal
        isOpen={Boolean(selectedMsg)}
        onClose={() => setSelectedMsg(null)}
        title={`Pesan dari ${selectedMsg?.nama}`}
      >
        <p style={{ fontSize: '13px', color: '#546358', marginBottom: '12px' }}>
          Email: {selectedMsg?.email}
        </p>
        <p style={{ fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>
          {selectedMsg?.pesan}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={() => setSelectedMsg(null)}>Tutup</Button>
        </div>
      </Modal>
    </div>
  );
}