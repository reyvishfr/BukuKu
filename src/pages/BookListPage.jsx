import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useBooks from '../hooks/useBooks.js';
import useDebounce from '../hooks/useDebounce.js';
import SearchBar from '../components/SearchBar.jsx';
import SubjectFilter from '../components/SubjectFilter.jsx';
import SortSelect from '../components/SortSelect.jsx';
import BookCard from '../components/BookCard.jsx';
import BookGridSkeleton from '../components/BookGridSkeleton.jsx';
import Pagination from '../components/Pagination.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { SUBJECTS } from '../services/constants.js';

// Halaman daftar buku: semua filter disimpan di URL (?q= &subject= &sort= &page=)
function BookListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL state
  const q = searchParams.get('q') ?? '';
  const subject = searchParams.get('subject') ?? '';
  const sort = searchParams.get('sort') ?? '';
  const page = Math.max(1, Number.parseInt(searchParams.get('page'), 10) || 1);

  // Input pencarian lokal, dikirim ke URL setelah di-debounce
  const [searchInput, setSearchInput] = useState(q);
  const debouncedSearch = useDebounce(searchInput, 500);

  // Server state
  const { data, loading, error, refetch } = useBooks({ q, subject, sort, page });

  /** Perbarui sebagian query params; nilai kosong dihapus dari URL */
  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined) next.delete(key);
      else next.set(key, String(value));
    });
    setSearchParams(next);
  };

  // Kirim kata kunci ke URL setelah user berhenti mengetik (reset ke halaman 1)
  useEffect(() => {
    const keyword = debouncedSearch.trim();
    if (keyword !== q) updateParams({ q: keyword, page: '' });
    // Sengaja hanya bergantung pada debouncedSearch agar tidak terjadi loop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Sinkronkan input jika q di URL berubah dari luar (tombol back, link beranda)
  useEffect(() => {
    setSearchInput((prev) => (prev.trim() === q ? prev : q));
  }, [q]);

  const handleSubjectChange = (value) => updateParams({ subject: value, page: '' });
  const handleSortChange = (value) => updateParams({ sort: value, page: '' });

  const handlePageChange = (nextPage) => {
    updateParams({ page: nextPage === 1 ? '' : nextPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const subjectLabel = SUBJECTS.find((s) => s.value === subject)?.label;
  const hasFilter = Boolean(q || subject || sort);

  // Judul halaman menyesuaikan filter yang aktif
  const heading = q ? `Hasil untuk “${q}”` : subjectLabel ?? 'Jelajahi Buku';

  // Tentukan konten utama berdasarkan status data
  const renderContent = () => {
    if (loading) return <BookGridSkeleton count={12} />;
    if (error) return <ErrorMessage message={error} onRetry={refetch} />;

    if (!data || data.books.length === 0) {
      return (
        <EmptyState
          icon="search"
          title="Buku tidak ditemukan"
          message="Coba kata kunci lain atau ganti filter subjek."
        >
          {hasFilter && (
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset pencarian
            </button>
          )}
        </EmptyState>
      );
    }

    return (
      <>
        <div className="book-grid">
          {data.books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        <Pagination currentPage={page} totalPages={data.totalPages} onPageChange={handlePageChange} />
      </>
    );
  };

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">{heading}</h1>
          <p className="page-subtitle">
            {data && !loading && !error
              ? `${data.numFound.toLocaleString('id-ID')} buku · halaman ${page} dari ${Math.max(data.totalPages, 1)}`
              : 'Cari berdasarkan judul atau penulis, lalu saring sesuai minatmu.'}
          </p>
        </div>
      </header>

      <div className="toolbar">
        <div className="toolbar-search">
          <SearchBar value={searchInput} onChange={setSearchInput} />
        </div>
        <div className="toolbar-filters">
          <SubjectFilter value={subject} onChange={handleSubjectChange} />
          <SortSelect value={sort} onChange={handleSortChange} />
          {hasFilter && (
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              Reset
            </button>
          )}
        </div>
      </div>

      {renderContent()}
    </section>
  );
}

export default BookListPage;
