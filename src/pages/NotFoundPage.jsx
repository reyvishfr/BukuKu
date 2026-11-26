import { Link } from 'react-router-dom';

// Halaman 404 untuk rute yang tidak dikenal
function NotFoundPage() {
  return (
    <section className="page not-found">
      <p className="eyebrow">Error 404</p>
      <h1 className="not-found-title">Halaman tidak ditemukan</h1>
      <p className="page-subtitle">Mungkin tautannya salah atau halaman ini sudah dipindahkan.</p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-primary">
          Ke Beranda
        </Link>
        <Link to="/buku" className="btn btn-secondary">
          Jelajahi buku
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
