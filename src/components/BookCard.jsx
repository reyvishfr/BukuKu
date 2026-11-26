import { Link } from 'react-router-dom';
import BookCover from './BookCover.jsx';
import Icon from './Icon.jsx';

/**
 * Kartu ringkas satu buku, klik untuk membuka halaman detail.
 * `action` (opsional) dirender di bawah kartu, di luar link (misal tombol hapus).
 */
function BookCard({ book, action }) {
  const { id, title, author, year, coverId, rating } = book;

  return (
    <article className="book-card">
      {/* Data ringkas dikirim lewat state sebagai cadangan di halaman detail */}
      <Link to={`/buku/${id}`} state={{ book }} className="book-card-link">
        <div className="book-card-cover">
          <BookCover coverId={coverId} title={title} />
        </div>
        <h3 className="book-card-title" title={title}>
          {title}
        </h3>
        <p className="book-card-author">{author}</p>
        {(year || rating) && (
          <div className="book-card-meta">
            {year && <span>{year}</span>}
            {rating && (
              <span className="rating">
                <Icon name="star" size={12} filled />
                {rating}
              </span>
            )}
          </div>
        )}
      </Link>
      {action && <div className="book-card-action">{action}</div>}
    </article>
  );
}

export default BookCard;
