import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Konfigurasi Vite untuk proyek React
export default defineConfig({
  plugins: [react()],
  // Pasang di root domain: '/'
  // Pasang di subfolder, misal namamu.infinityfreeapp.com/bukuku/ -> ganti jadi '/bukuku/'
  base: '/',
});
