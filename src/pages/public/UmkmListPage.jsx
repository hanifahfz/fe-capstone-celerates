import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Shapes, MapPin, ArrowUpRight, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { DUSUN_LIST } from '../../data/mockData';
import Pagination from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/StateFeedback';
import Button from '../../components/ui/Button';

export default function UmkmListPage() {
  const { umkmList, categories } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [selectedKategori, setSelectedKategori] = useState(searchParams.get('kategori') || '');
  const [selectedDusun, setSelectedDusun] = useState(searchParams.get('dusun') || '');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // Hanya tampilkan UMKM berstatus Aktif di katalog publik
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
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <h1
        style={{
          fontSize: '30px',
          fontWeight: 800,
          color: 'var(--color-primary)',
          marginBottom: '22px',
        }}
      >
        Katalog Direktori Usaha Mikro, Kecil &amp; Menengah
      </h1>

      {/* Search & Filter Box */}
      <div className="card" style={{ padding: '20px 24px', marginBottom: '32px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr auto',
            gap: '14px',
            alignItems: 'center',
          }}
        >
          <div className="input-wrapper">
            <span className="input-icon">
              <Search size={18} />
            </span>
            <input
              type="text"
              className="form-control tinted with-icon"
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
              className="form-control tinted with-icon"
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
              className="form-control tinted with-icon"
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
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
              FILTER AKTIF:
            </span>

            {keyword && (
              <span
                className="badge-green"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 999 }}
              >
                Kata Kunci: “{keyword}”
                <X size={14} style={{ cursor: 'pointer' }} onClick={() => setKeyword('')} />
              </span>
            )}

            {selectedKategori && (
              <span
                className="badge-green"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 999 }}
              >
                Kategori: {selectedKategori}
                <X
                  size={14}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedKategori('')}
                />
              </span>
            )}

            {selectedDusun && (
              <span
                className="badge-green"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 999 }}
              >
                {selectedDusun}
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

      {/* Grid 3 Kolom */}
      {paginatedData.length === 0 ? (
        <EmptyState
          title="UMKM tidak ditemukan"
          description="Coba ubah kata kunci pencarian atau reset filter kategori dan dusun."
          action={<Button onClick={handleResetFilters}>Reset Pencarian</Button>}
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '26px' }}>
          {paginatedData.map((item) => (
            <div
              key={item.id}
              className="card"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  position: 'relative',
                  height: '185px',
                  background: 'var(--color-placeholder)',
                }}
              >
                {item.fotoUrl && (
                  <img
                    src={item.fotoUrl}
                    alt={item.namaUsaha}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: 'var(--color-placeholder)',
                      display: 'inline-block',
                    }}
                  />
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