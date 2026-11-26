import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import useBookDetail from '../hooks/useBookDetail.js';
import useFavorites from '../hooks/useFavorites.js';
import BookCover from '../components/BookCover.jsx';
import FavoriteButton from '../components/FavoriteButton.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Icon from '../components/Icon.jsx';

// Panjang deskripsi sebelum dipotong dengan tombol "Selengkapnya"
const DESCRIPTION_LIMIT = 600;

/**
 * Rapikan deskripsi dari Open Library:
 * - buang bagian setelah garis pemisah "----" (biasanya daftar link)
 * - ubah link markdown [teks](url) menjadi teks biasa
 */
function cleanDescription(text) {
  return text
    .split(/\n-{3,}/)[0]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

// Halaman detail buku (dynamic route /buku/:id)
function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: book, loading, error, refetch } = useBookDetail(id);
  const { isFavorite, toggleFavorite } = useFavorites();

  // Local state: tampilkan deskripsi penuh atau terpotong
  const [showFullDescription, setShowFullDescription] = useState(false);

  // Data ringkas dari BookCard (jika datang dari daftar), dipakai sebagai cadangan
  const previewBook = location.state?.book;

  // Perbarui judul tab browser
  useEffect(() => {
    if (book?.title) document.title = `${book.title} - BukuKu`;
    return () => {
      document.title = 'BukuKu - Katalog Buku Online';
    };
  }, [book?.title]);

  // Reset toggle deskripsi saat pindah buku
  useEffect(() => setShowFullDescription(false), [id]);

  // Kembali ke halaman sebelumnya (filter tetap terjaga); jika dibuka langsung, ke /buku
  const handleBack = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate('/buku');
  };

  const backButton = (
    <button type="button" className="back-link" onClick={handleBack}>
      <Icon name="arrow-left" size={16} />
      Kembali
    </button>
  );

  if (loading) {
    return (
      <section className="page">
        {backButton}
        <Loading message="Memuat detail buku..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        {backButton}
        <ErrorMessage message={error} onRetry={refetch} />
      </section>
    );
  }

  if (!book) return null;

  // Tahun & cover dari detail, jika kosong pakai data dari kartu
  const year = book.year ?? previewBook?.year ?? null;
  const coverId = book.coverId ?? previewBook?.coverId ?? null;

  const description = cleanDescription(book.description);
  const isLongDescription = description.length > DESCRIPTION_LIMIT;
  const visibleDescription =
    isLongDescription && !showFullDescription
      ? `${description.slice(0, DESCRIPTION_LIMIT).trimEnd()}…`
      : description;

  const { average, count } = book.rating;

  return (
    <section className="page">
      {backButton}

      <article className="detail">
        <div className="detail-cover">
          <BookCover coverId={coverId} title={book.title} size="L" />
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{book.title}</h1>
          <p className="detail-author">{book.author}</p>

          <dl className="detail-meta">
            <div className="detail-meta-item">
              <dt>Terbit pertama</dt>
              <dd>{year ?? '-'}</dd>
            </div>
            <div className="detail-meta-item">
              <dt>Rating</dt>
              <dd>
                {average ? (
                  <span className="rating rating-lg">
                    <Icon name="star" size={16} filled />
                    {average}
                    <small>({count.toLocaleString('id-ID')})</small>
                  </span>
                ) : (
                  'Belum ada'
                )}
              </dd>
            </div>
            <div className="detail-meta-item">
              <dt>Subjek</dt>
              <dd>{book.subjects.length || '-'}</dd>
            </div>
          </dl>

          {/* Tombol favorit terhubung ke FavoriteContext (data ringkas saja) */}
          <div className="detail-actions">
            <FavoriteButton
              isFavorite={isFavorite(book.id)}
              onToggle={() =>
                toggleFavorite({ id: book.id, title: book.title, author: book.author, coverId })
              }
            />
            <a
              href={`https://openlibrary.org/works/${book.id}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Open Library
              <Icon name="external" size={16} />
            </a>
          </div>

          <div className="detail-section">
            <h2 className="detail-heading">Tentang buku ini</h2>
            {description ? (
              <>
                <p className="prose">{visibleDescription}</p>
                {isLongDescription && (
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setShowFullDescription((prev) => !prev)}
                  >
                    {showFullDescription ? 'Tampilkan lebih sedikit' : 'Baca selengkapnya'}
                  </button>
                )}
              </>
            ) : (
              <p className="muted">Belum ada deskripsi untuk buku ini.</p>
            )}
          </div>

          {book.subjects.length > 0 && (
            <div className="detail-section">
              <h2 className="detail-heading">Subjek</h2>
              <div className="tag-list">
                {book.subjects.map((subject) => (
                  <Link key={subject} to={`/buku?q=${encodeURIComponent(subject)}`} className="tag">
                    {subject}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </section>
  );
}

export default BookDetailPage;
