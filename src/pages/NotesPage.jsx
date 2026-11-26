import useNotes from '../hooks/useNotes.js';
import useFavorites from '../hooks/useFavorites.js';
import NoteForm from '../components/NoteForm.jsx';
import NoteList from '../components/NoteList.jsx';
import EmptyState from '../components/EmptyState.jsx';

// Halaman catatan baca: form di kiri, daftar catatan di kanan (desktop)
function NotesPage() {
  const { notes, addNote, removeNote } = useNotes();
  const { favorites } = useFavorites();

  // Judul buku favorit dijadikan saran di input judul
  const titleSuggestions = [...new Set(favorites.map((book) => book.title))];

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Catatan Baca</h1>
          <p className="page-subtitle">Tulis kesan atau ringkasan dari buku yang sudah kamu baca.</p>
        </div>
      </header>

      <div className="notes-layout">
        <div className="notes-form-col">
          <div className="panel">
            <h2 className="panel-title">Catatan baru</h2>
            <NoteForm onSubmit={addNote} titleSuggestions={titleSuggestions} />
          </div>
        </div>

        <div className="notes-list-col">
          <h2 className="panel-title">
            Catatan kamu <span className="count">{notes.length}</span>
          </h2>
          {notes.length === 0 ? (
            <EmptyState
              icon="pen"
              title="Belum ada catatan"
              message="Catatan yang kamu simpan akan muncul di sini."
            />
          ) : (
            <NoteList notes={notes} onRemove={removeNote} />
          )}
        </div>
      </div>
    </section>
  );
}

export default NotesPage;
