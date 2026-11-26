import { createContext, useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

// Context global untuk daftar buku favorit
export const FavoriteContext = createContext(null);

const STORAGE_KEY = 'bukuku_favorites';

/** Simpan hanya data ringkas: id, judul, penulis, cover */
function toSummary(book) {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    coverId: book.coverId ?? null,
  };
}

/** Provider favorit: state disimpan otomatis ke localStorage */
export function FavoriteProvider({ children }) {
  const [storedFavorites, setFavorites] = useLocalStorage(STORAGE_KEY, []);

  // Jaga-jaga jika isi localStorage bukan array (rusak / diubah manual)
  const favorites = Array.isArray(storedFavorites) ? storedFavorites : [];

  const isFavorite = useCallback(
    (id) => favorites.some((item) => item.id === id),
    [favorites]
  );

  const addFavorite = useCallback(
    (book) => {
      setFavorites((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        // Cegah duplikat; buku terbaru ditaruh paling atas
        return list.some((item) => item.id === book.id) ? list : [toSummary(book), ...list];
      });
    },
    [setFavorites]
  );

  const removeFavorite = useCallback(
    (id) => {
      setFavorites((prev) => (Array.isArray(prev) ? prev.filter((item) => item.id !== id) : []));
    },
    [setFavorites]
  );

  const toggleFavorite = useCallback(
    (book) => {
      if (isFavorite(book.id)) removeFavorite(book.id);
      else addFavorite(book);
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites]);

  // Memo agar komponen konsumen tidak re-render tanpa perlu
  const value = useMemo(
    () => ({ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite, clearFavorites }),
    [favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite, clearFavorites]
  );

  return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
}

