import { useContext } from 'react';
import { FavoriteContext } from '../context/FavoriteContext.jsx';

/** Akses state & aksi favorit dari komponen mana pun */
function useFavorites() {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavorites harus dipakai di dalam <FavoriteProvider>.');
  }
  return context;
}

export default useFavorites;

