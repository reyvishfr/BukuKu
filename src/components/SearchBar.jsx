import Icon from './Icon.jsx';

/**
 * Input pencarian (controlled).
 * Jika `onSubmit` diberikan, tampil sebagai form dengan tombol "Cari".
 */
function SearchBar({ value, onChange, onSubmit, size = 'md', placeholder = 'Cari judul atau penulis' }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form className={`search-bar search-bar-${size}`} role="search" onSubmit={handleSubmit}>
      <Icon name="search" size={size === 'lg' ? 20 : 18} className="search-bar-icon" />
      <input
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Kata kunci pencarian"
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Hapus kata kunci"
        >
          <Icon name="x" size={16} />
        </button>
      )}
      {onSubmit && (
        <button type="submit" className="btn btn-primary search-bar-button">
          Cari
        </button>
      )}
    </form>
  );
}

export default SearchBar;
