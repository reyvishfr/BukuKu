import Icon from './Icon.jsx';

/** Tampilan saat data kosong. `icon` = nama ikon, `children` bisa diisi tombol aksi. */
function EmptyState({ icon = 'search', title = 'Tidak ada data', message, children }) {
  return (
    <div className="state">
      <span className="state-icon">
        <Icon name={icon} size={22} />
      </span>
      <h3 className="state-title">{title}</h3>
      {message && <p className="state-text">{message}</p>}
      {children}
    </div>
  );
}

export default EmptyState;
