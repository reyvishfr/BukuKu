import { useState, useEffect } from 'react';

/**
 * Menunda perubahan nilai sampai user berhenti mengetik selama `delay` ms.
 * Dipakai untuk search input agar tidak spam API.
 */
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // Reset timer setiap kali value berubah sebelum delay habis
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;

