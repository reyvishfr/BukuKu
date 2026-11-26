import { useCallback } from 'react';
import useFetch from './useFetch.js';
import { getBookDetail } from '../services/bookService.js';

/** Ambil detail satu buku berdasarkan id work (contoh: OL45804W) */
function useBookDetail(id) {
  const fetcher = useCallback((signal) => getBookDetail(id, signal), [id]);
  return useFetch(fetcher);
}

export default useBookDetail;

