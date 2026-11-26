// Konstanta yang dipakai bersama oleh service dan komponen

// Jumlah buku per halaman
export const PAGE_LIMIT = 12;

// Batas halaman maksimum agar pagination tidak terlalu dalam (request berat)
export const MAX_PAGES = 100;

// Daftar subjek statis untuk filter dropdown & shortcut di beranda
export const SUBJECTS = [
  { value: 'fantasy', label: 'Fantasi' },
  { value: 'science fiction', label: 'Fiksi Ilmiah' },
  { value: 'romance', label: 'Romansa' },
  { value: 'history', label: 'Sejarah' },
  { value: 'programming', label: 'Pemrograman' },
  { value: 'biography', label: 'Biografi' },
  { value: 'mystery', label: 'Misteri' },
  { value: 'children', label: 'Anak-anak' },
  { value: 'horror', label: 'Horor' },
  { value: 'classics', label: 'Klasik' },
  { value: 'business', label: 'Bisnis' },
  { value: 'psychology', label: 'Psikologi' },
];

// Opsi sorting: value kosong = paling relevan (default Open Library)
export const SORT_OPTIONS = [
  { value: '', label: 'Paling relevan' },
  { value: 'new', label: 'Terbaru' },
  { value: 'old', label: 'Terlama' },
  { value: 'rating', label: 'Rating tertinggi' },
];
