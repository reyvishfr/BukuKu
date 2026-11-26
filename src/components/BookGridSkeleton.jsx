/** Kerangka abu-abu selama daftar buku dimuat (pengganti spinner) */
function BookGridSkeleton({ count = 12, className = 'book-grid' }) {
  return (
    <div className={className} aria-busy="true" aria-label="Memuat daftar buku">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton skeleton-cover" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      ))}
    </div>
  );
}

export default BookGridSkeleton;
