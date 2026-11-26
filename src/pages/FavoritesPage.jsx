import { Link } from 'react-router-dom';
import useFavorites from '../hooks/useFavorites.js';
import BookCard from '../components/BookCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';

// Halaman daftar buku favorit (data dari FavoriteContext + localStorage)
function FavoritesPage() {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();

  const handleClearAll = () => {
    if (window.confirm('Hapus semua buku dari daftar favorit?')) clearFavorites();
  };

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Favorit</h1>
          <p className="page-subtitle">
            {favorites.length
              ? `${favorites.length} buku tersimpan`
              : 'Simpan buku yang ingin kamu baca nanti.'}
          </p>
        </div>
        {favorites.length > 0 && (
          <button type="button" className="btn btn-ghost btn-danger" onClick={handleClearAll}>
            Hapus semua
          </button>
        )}
      </header>

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Belum ada buku favorit"
          message="Buka halaman detail buku, lalu tekan Simpan ke Favorit."
        >
          <Link to="/buku" className="btn btn-primary">
            Jelajahi buku
          </Link>
        </EmptyState>
      ) : (
        <div className="book-grid">
          {favorites.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              action={
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeFavorite(book.id)}
                >
                  <Icon name="trash" size={14} />
                  Hapus
                </button>
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default FavoritesPage;
