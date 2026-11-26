import Icon from './Icon.jsx';

/**
 * Tombol tambah/hapus favorit.
 * Status & aksi diterima lewat props agar komponen tetap murni tampilan.
 */
function FavoriteButton({ isFavorite = false, onToggle, disabled = false }) {
  return (
    <button
      type="button"
      className={`btn ${isFavorite ? 'btn-secondary favorite-active' : 'btn-primary'}`}
      onClick={onToggle}
      disabled={disabled || !onToggle}
      aria-pressed={isFavorite}
    >
      <Icon name="heart" size={18} filled={isFavorite} />
      {isFavorite ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
    </button>
  );
}

export default FavoriteButton;
