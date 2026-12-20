import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Shapes, MapPin, ArrowUpRight, X, User } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { DUSUN_LIST } from '../../data/mockData';
import Pagination from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/StateFeedback';
import Button from '../../components/ui/Button';

const filterChipStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 999,
  backgroundColor: '#FFDBC9',
  color: '#2B2B2B',
  padding: '6px 14px',
  fontSize: '13px',
  fontWeight: 600,
};

export default function UmkmListPage() {
  const { umkmList, categories, loading } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [selectedKategori, setSelectedKategori] = useState(searchParams.get('kategori') || '');
  const [selectedDusun, setSelectedDusun] = useState(searchParams.get('dusun') || '');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const activeUmkm = useMemo(
    () => umkmList.filter((item) => item.status === 'Aktif'),
    [umkmList]
  );

  const filteredUmkm = useMemo(() => {
    return activeUmkm.filter((item) => {
      const matchKeyword =
        !keyword.trim() ||
        item.namaUsaha.toLowerCase().includes(keyword.toLowerCase()) ||
        item.pemilik.toLowerCase().includes(keyword.toLowerCase());
      const matchKategori = !selectedKategori || item.kategori === selectedKategori;
      const matchDusun = !selectedDusun || item.dusun === selectedDusun;
      return matchKeyword && matchKategori && matchDusun;
    });
  }, [activeUmkm, keyword, selectedKategori, selectedDusun]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredUmkm.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUmkm, currentPage]);

  const handleResetFilters = () => {
    setKeyword('');
    setSelectedKategori('');
    setSelectedDusun('');
    setSearchParams({});
    setCurrentPage(1);
  };

  const hasActiveFilter = Boolean(keyword || selectedKategori || selectedDusun);

  return (
    <div className="container" style={{ paddingTop: '36px', paddingBottom: '60px' }}>
      <h1
        style={{
          fontSize: 'clamp(22px, 3vw, 30px)',
          fontWeight: 800,
          color: 'var(--color-primary)',
          marginBottom: '22px',
        }}
      >
        Katalog Direktori Usaha Mikro, Kecil &amp; Menengah
      </h1>

      {/* Search & Filter Box */}
      <div className="card" style={{ padding: '20px 24px', marginBottom: '32px' }}>
        <div className="filter-grid-umkm">
          <div className="input-wrapper">
            <span className="input-icon">
              <Search size={18} />
            </span>
            <input
              type="text"
              className="form-control with-icon"
              placeholder="Cari nama UMKM"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="input-wrapper">
            <span className="input-icon">
              <Shapes size={18} />
            </span>
            <select
              className="form-control with-icon"
              value={selectedKategori}
              onChange={(e) => {
                setSelectedKategori(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.nama}>
                  {cat.nama}
                </option>
              ))}
            </select>
          </div>

          <div className="input-wrapper">
            <span className="input-icon">
              <MapPin size={18} />
            </span>
            <select
              className="form-control with-icon"
              value={selectedDusun}
              onChange={(e) => {
                setSelectedDusun(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Dusun</option>
              {DUSUN_LIST.map((dusun) => (
                <option key={dusun} value={dusun}>
                  {dusun}
                </option>
              ))}
            </select>
          </div>

          <Button onClick={() => setCurrentPage(1)}>Cari</Button>
        </div>

        {/* Filter Aktif Chips */}
        {hasActiveFilter && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px',
              marginTop: '16px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#2B2B2B' }}>
              FILTER AKTIF:
            </span>

            {keyword && (
              <span style={filterChipStyle}>
                Kata Kunci: “{keyword}”
                <X size={14} style={{ cursor: 'pointer' }} onClick={() => setKeyword('')} />
              </span>
            )}

            {selectedKategori && (
              <span style={filterChipStyle}>
                Kategori: {selectedKategori}
                <X
                  size={14}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedKategori('')}
                />
              </span>
            )}

            {selectedDusun && (
              <span style={filterChipStyle}>
                Dusun: {selectedDusun}
                <X size={14} style={{ cursor: 'pointer' }} onClick={() => setSelectedDusun('')} />
              </span>
            )}

            <button
              type="button"
              onClick={handleResetFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-accent-brown)',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </div>

      {/* Grid Responsif */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--color-text-muted)' }}>
          Memuat katalog UMKM...
        </div>
      ) : paginatedData.length === 0 ? (
        <EmptyState
          title="UMKM tidak ditemukan"
          description="Coba ubah kata kunci pencarian atau reset filter kategori dan dusun."
          action={<Button onClick={handleResetFilters}>Reset Pencarian</Button>}
        />
      ) : (
        <div className="grid-3-col">
          {paginatedData.map((item) => (
            <div
              key={item.id}
              className="card"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '2 / 1',
                  background: 'var(--color-placeholder)',
                  overflow: 'hidden',
                }}
              >
                {item.fotoUrl && (
                  <img
                    src={item.fotoUrl}
                    alt={item.namaUsaha}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                )}
                <span
                  className="badge-peach"
                  style={{ position: 'absolute', top: '14px', right: '14px' }}
                >
                  {item.kategori}
                </span>
              </div>

              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
                  {item.namaUsaha}
                </h3>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    color: 'var(--color-text-muted)',
                    marginBottom: '8px',
                  }}
                >
                  <MapPin size={16} />
                  <span>{item.dusun}</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    color: 'var(--color-text-muted)',
                    marginBottom: '18px',
                  }}
                >
                  <User size={16} />
                  <span>{item.pemilik}</span>
                </div>

                <Link
                  to={`/umkm/${item.id}`}
                  className="btn btn-primary btn-full"
                  style={{ marginTop: 'auto' }}
                >
                  Lihat Profil Usaha <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalItems={filteredUmkm.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        label="Data UMKM"
      />
    </div>
  );
}