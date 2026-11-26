import { useState } from 'react';

const INITIAL_VALUES = { name: '', bookTitle: '', note: '' };

// Aturan panjang minimum
const MIN_NAME = 3;
const MIN_NOTE = 10;

/** Validasi semua field, kembalikan object berisi pesan error per field */
export function validateNote(values) {
  const errors = {};
  const name = values.name.trim();
  const bookTitle = values.bookTitle.trim();
  const note = values.note.trim();

  if (!name) errors.name = 'Nama wajib diisi.';
  else if (name.length < MIN_NAME) errors.name = `Nama minimal ${MIN_NAME} karakter.`;

  if (!bookTitle) errors.bookTitle = 'Judul buku wajib diisi.';

  if (!note) errors.note = 'Catatan wajib diisi.';
  else if (note.length < MIN_NOTE) errors.note = `Catatan minimal ${MIN_NOTE} karakter.`;

  return errors;
}

/**
 * Form catatan dengan controlled components.
 * Error tampil setelah field disentuh (blur) atau setelah percobaan submit.
 * `titleSuggestions` (opsional) dipakai sebagai saran judul buku.
 */
function NoteForm({ onSubmit, titleSuggestions = [] }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});

  const errors = validateNote(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) {
      // Tandai semua field agar seluruh error terlihat
      setTouched({ name: true, bookTitle: true, note: true });
      return;
    }
    onSubmit(values);
    setValues(INITIAL_VALUES);
    setTouched({});
  };

  // Error hanya ditampilkan untuk field yang sudah disentuh
  const showError = (field) => touched[field] && errors[field];
  const noteLength = values.note.trim().length;

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Nama <span className="required">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={`form-control ${showError('name') ? 'is-invalid' : ''}`}
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Nama kamu"
          aria-invalid={Boolean(showError('name'))}
          aria-describedby="name-error"
        />
        {showError('name') && (
          <p id="name-error" className="form-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="bookTitle" className="form-label">
          Judul Buku <span className="required">*</span>
        </label>
        <input
          id="bookTitle"
          name="bookTitle"
          type="text"
          list="favorite-titles"
          className={`form-control ${showError('bookTitle') ? 'is-invalid' : ''}`}
          value={values.bookTitle}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Judul buku yang kamu baca"
          aria-invalid={Boolean(showError('bookTitle'))}
          aria-describedby="bookTitle-error"
        />
        {/* Saran judul dari daftar favorit */}
        <datalist id="favorite-titles">
          {titleSuggestions.map((title) => (
            <option key={title} value={title} />
          ))}
        </datalist>
        {showError('bookTitle') && (
          <p id="bookTitle-error" className="form-error">
            {errors.bookTitle}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="note" className="form-label">
          Catatan <span className="required">*</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows={5}
          className={`form-control ${showError('note') ? 'is-invalid' : ''}`}
          value={values.note}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tulis ulasan atau catatan bacaanmu (min. 10 karakter)"
          aria-invalid={Boolean(showError('note'))}
          aria-describedby="note-error"
        />
        <div className="form-hint-row">
          {showError('note') ? (
            <p id="note-error" className="form-error">
              {errors.note}
            </p>
          ) : (
            <span />
          )}
          <span className={`form-counter ${noteLength >= MIN_NOTE ? 'ok' : ''}`}>
            {noteLength}/{MIN_NOTE}+
          </span>
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={!isValid}>
        Simpan Catatan
      </button>
    </form>
  );
}

export default NoteForm;

