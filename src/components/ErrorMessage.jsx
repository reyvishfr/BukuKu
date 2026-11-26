import Icon from './Icon.jsx';

/** Pesan error dengan tombol "Coba lagi" (opsional) */
function ErrorMessage({ message = 'Terjadi kesalahan.', onRetry }) {
  return (
    <div className="state" role="alert">
      <span className="state-icon state-icon-error">
        <Icon name="alert" size={22} />
      </span>
      <h3 className="state-title">Gagal memuat data</h3>
      <p className="state-text">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Coba lagi
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
