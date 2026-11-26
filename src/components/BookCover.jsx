import { useState } from 'react';
import { getCoverUrl } from '../services/bookService.js';

// Warna sampul cadangan, dipilih konsisten berdasarkan judul
const PLACEHOLDER_COLORS = ['#2f4858', '#5b3a29', '#3d5a40', '#6b2d3c', '#3b3f6b', '#7a5c2e'];

function pickColor(text = '') {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0;
  return PLACEHOLDER_COLORS[Math.abs(hash) % PLACEHOLDER_COLORS.length];
}

/**
 * Menampilkan cover buku. Jika cover tidak ada atau gagal dimuat,
 * tampilkan sampul polos berwarna dengan judul buku.
 */
function BookCover({ coverId, title, size = 'M', className = '' }) {
  const [failed, setFailed] = useState(false);
  const url = getCoverUrl(coverId, size);

  if (!url || failed) {
    return (
      <div
        className={`book-cover book-cover-placeholder ${className}`}
        style={{ '--cover-bg': pickColor(title) }}
        role="img"
        aria-label={`Sampul ${title} tidak tersedia`}
      >
        <span className="book-cover-title">{title}</span>
        <span className="book-cover-rule" />
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={`Sampul buku ${title}`}
      loading="lazy"
      className={`book-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

export default BookCover;
