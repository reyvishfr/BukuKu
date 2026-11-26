import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useBooks from '../hooks/useBooks.js';
import SearchBar from '../components/SearchBar.jsx';
import BookCard from '../components/BookCard.jsx';
import BookCover from '../components/BookCover.jsx';
import BookGridSkeleton from '../components/BookGridSkeleton.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Icon from '../components/Icon.jsx';
import { SUBJECTS } from '../services/constants.js';

// Subjek yang ditampilkan sebagai tautan cepat di bawah kotak pencarian
const QUICK_SUBJECTS = ['fantasy', 'mystery', 'history', 'programming'];

// Warna latar lembut untuk kotak subjek
const TILE_COLORS = ['#f3ede4', '#e8efe9', '#eceaf4', '#f4e9e7', '#e6eef3', '#f2efe1'];

// Subjek untuk bagian rekomendasi di beranda
const FEATURED_SUBJECT = 'classics';

// Halaman Beranda: hero + pencarian + subjek + rekomendasi buku
function HomePage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const { data, loading, error, refetch } = useBooks({ subject: FEATURED_SUBJECT });

  // Arahkan ke halaman daftar buku dengan kata kunci di URL
  const handleSearch = (value) => {
    const trimmed = value.trim();
    navigate(trimmed ? `/buku?q=${encodeURIComponent(trimmed)}` : '/buku');
  };

  const featuredBooks = data?.books.slice(0, 6) ?? [];
  // Tiga sampul pertama yang punya cover dipakai sebagai visual hero
  const heroBooks = (data?.books ?? []).filter((book) => book.coverId).slice(0, 3);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Katalog buku dari Open Library</p>
          <h1 className="hero-title">Temukan buku berikutnya untuk kamu baca.</h1>
          <p className="hero-text">
            Cari dari jutaan judul berdasarkan judul atau nama penulis, simpan yang menarik, dan
            tulis kesanmu setelah selesai membaca.
          </p>

          <div className="hero-search">
            <SearchBar value={keyword} onChange={setKeyword} onSubmit={handleSearch} size="lg" />
          </div>

          <div className="quick-links">
            <span>Populer:</span>
            {QUICK_SUBJECTS.map((value) => {
              const subject = SUBJECTS.find((s) => s.value === value);
              return (
                <Link key={value} to={`/buku?subject=${encodeURIComponent(value)}`}>
                  {subject?.label ?? value}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          {[0, 1, 2].map((index) => {
            const book = heroBooks[index];
            return (
              <div key={index} className={`hero-cover hero-cover-${index + 1}`}>
                {book ? (
                  <BookCover coverId={book.coverId} title={book.title} />
                ) : (
                  <div className="skeleton" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Jelajahi berdasarkan subjek</h2>
        </div>
        <div className="subject-grid">
          {SUBJECTS.map((subject, index) => (
            <Link
              key={subject.value}
              to={`/buku?subject=${encodeURIComponent(subject.value)}`}
              className="subject-tile"
              style={{ '--tile-bg': TILE_COLORS[index % TILE_COLORS.length] }}
            >
              <span>{subject.label}</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Karya klasik yang banyak dibaca</h2>
            <p className="section-text">Judul-judul yang tetap relevan dari generasi ke generasi.</p>
          </div>
          <Link to={`/buku?subject=${FEATURED_SUBJECT}`} className="link-arrow">
            Lihat semua <Icon name="arrow-right" size={16} />
          </Link>
        </div>

        {loading && <BookGridSkeleton count={6} className="book-row" />}
        {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}
        {!loading && !error && (
          <div className="book-row">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
