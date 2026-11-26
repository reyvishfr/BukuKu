import { useState, useEffect } from 'react';

/**
 * Seperti useState, tetapi nilainya disimpan di localStorage.
 * Aman jika data rusak / localStorage tidak tersedia.
 */
function useLocalStorage(key, initialValue) {
  // Lazy initializer: baca localStorage hanya sekali saat mount
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Simpan ke localStorage setiap kali nilai berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan jika storage penuh / diblokir browser
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;

