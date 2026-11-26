import { useCallback } from 'react';
import useFetch from './useFetch.js';
import { searchBooks } from '../services/bookService.js';

/**
 * Ambil daftar buku berdasarkan kata kunci, subjek, sort, dan halaman.
 * data berbentuk { books, numFound, totalPages, page }.
 */
function useBooks({ q = '', subject = '', sort = '', page = 1 } = {}) {
  const fetcher = useCallback(
    (signal) => searchBooks({ q, subject, sort, page }, signal),
    [q, subject, sort, page]
  );

  return useFetch(fetcher);
}

export default useBooks;

