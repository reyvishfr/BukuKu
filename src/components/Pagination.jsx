import Icon from './Icon.jsx';

/**
 * Hitung nomor halaman yang ditampilkan, contoh: [1, '...', 4, 5, 6, '...', 20]
 */
function getPageNumbers(current, total) {
  const middle = [];
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    middle.push(i);
  }

  const pages = [1];
  if (middle.length && middle[0] > 2) pages.push('...');
  pages.push(...middle);
  if (middle.length && middle[middle.length - 1] < total - 1) pages.push('...');
  if (total > 1) pages.push(total);
  return pages;
}

/** Navigasi halaman: Sebelumnya, nomor halaman, Berikutnya */
function Pagination({ currentPage, totalPages, onPageChange }) {
  // Tidak perlu pagination jika hanya 1 halaman
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Navigasi halaman">
      <button
        type="button"
        className="pagination-btn pagination-step"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <Icon name="chevron-left" size={16} />
        <span className="pagination-text">Sebelumnya</span>
      </button>

      <div className="pagination-pages">
        {pages.map((page, index) =>
          page === '...' ? (
            <span key={`ellipsis-${index}`} className="pagination-ellipsis">
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        className="pagination-btn pagination-step"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <span className="pagination-text">Berikutnya</span>
        <Icon name="chevron-right" size={16} />
      </button>
    </nav>
  );
}

export default Pagination;
