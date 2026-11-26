import { useState, useEffect, useCallback } from 'react';

/**
 * Hook generik untuk server state: { data, loading, error, refetch }.
 * `fetcher` menerima AbortSignal dan harus di-memo (useCallback) oleh pemanggil.
 * Request lama dibatalkan otomatis setiap kali fetcher berubah atau komponen unmount.
 */
function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetcher(controller.signal)
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        // Request yang dibatalkan sengaja diabaikan
        if (err.name === 'AbortError') return;
        setData(null);
        setError(err.message || 'Terjadi kesalahan.');
        setLoading(false);
      });

    // Batalkan request saat dependency berubah / unmount
    return () => controller.abort();
  }, [fetcher, reloadKey]);

  // Memicu ulang request (misal dari tombol "Coba lagi")
  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, loading, error, refetch };
}

export default useFetch;

