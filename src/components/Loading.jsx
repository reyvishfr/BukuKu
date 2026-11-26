/** Indikator loading dengan spinner */
function Loading({ message = 'Memuat data...' }) {
  return (
    <div className="state" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="state-text">{message}</p>
    </div>
  );
}

export default Loading;
