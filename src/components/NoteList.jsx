import Icon from './Icon.jsx';

// Format tanggal ke gaya Indonesia, contoh: 12 Nov 2026 06.30
const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

/** Daftar catatan baca dengan tombol hapus per item */
function NoteList({ notes, onRemove }) {
  return (
    <ul className="note-list">
      {notes.map((item) => (
        <li key={item.id} className="note-item">
          <div className="note-item-header">
            <div>
              <h3 className="note-item-title">{item.bookTitle}</h3>
              <p className="note-item-meta">
                {item.name} · {dateFormatter.format(new Date(item.createdAt))}
              </p>
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={() => onRemove(item.id)}
              aria-label={`Hapus catatan ${item.bookTitle}`}
              title="Hapus catatan"
            >
              <Icon name="trash" size={17} />
            </button>
          </div>
          <p className="note-item-body">{item.note}</p>
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
