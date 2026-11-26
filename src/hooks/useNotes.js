import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage.js';

const STORAGE_KEY = 'bukuku_notes';

/** Buat id unik sederhana untuk tiap catatan */
function createId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** Kelola daftar catatan baca (state + localStorage) */
function useNotes() {
  const [storedNotes, setNotes] = useLocalStorage(STORAGE_KEY, []);
  const notes = Array.isArray(storedNotes) ? storedNotes : [];

  // Tambah catatan baru di urutan paling atas
  const addNote = useCallback(
    ({ name, bookTitle, note }) => {
      const newNote = {
        id: createId(),
        name: name.trim(),
        bookTitle: bookTitle.trim(),
        note: note.trim(),
        createdAt: new Date().toISOString(),
      };
      setNotes((prev) => [newNote, ...(Array.isArray(prev) ? prev : [])]);
    },
    [setNotes]
  );

  const removeNote = useCallback(
    (id) => setNotes((prev) => (Array.isArray(prev) ? prev.filter((n) => n.id !== id) : [])),
    [setNotes]
  );

  return { notes, addNote, removeNote };
}

export default useNotes;

