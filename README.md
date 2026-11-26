# BukuKu – Katalog Buku Online

Aplikasi web katalog buku interaktif berbasis **React + Vite + React Router DOM v6**, menggunakan data dari public API [Open Library](https://openlibrary.org/developers/api).

🔗 **Link Website (Live Demo):** _(isi link InfinityFree kamu di sini)_

---

## 1. Routing dan Navigasi

Aplikasi menggunakan **React Router DOM v6** (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `Link`, `NavLink`, `useParams`, `useSearchParams`, `useNavigate`). Seluruh halaman dibungkus dalam **Nested Route** menggunakan `MainLayout` (`Navbar` + `<Outlet />`) sehingga perpindahan halaman berjalan secara *client-side* tanpa *reload* halaman penuh.

| Path | Halaman | Keterangan |
|---|---|---|
| `/` | `HomePage` | Halaman utama: hero, pencarian cepat, kategori subjek, rekomendasi buku klasik |
| `/buku` | `BookListPage` | Katalog buku dengan fitur *search*, *filter* subjek, *sorting*, dan *pagination* |
| `/buku/:id` | `BookDetailPage` | **Dynamic route** detail buku berdasarkan ID Open Library (contoh: `/buku/OL45804W`) |
| `/favorit` | `FavoritesPage` | Daftar buku favorit yang disimpan pengguna |
| `/catatan` | `NotesPage` | Formulir interaktif dan daftar catatan/ulasan bacaan |
| `*` | `NotFoundPage` | Halaman 404 jika rute tidak ditemukan |

---

## 2. State Management

Aplikasi menerapkan 5 jenis *state* sesuai kebutuhan data:

1. **Local State (`useState`)**
   - Mengatur buka/tutup menu navigasi mobile pada `Navbar`.
   - Mengatur tombol *"Baca selengkapnya"* pada deskripsi di `BookDetailPage`.
2. **Global State (`Context API`)**
   - `FavoriteContext` menyediakan daftar buku favorit (`favorites`) beserta fungsi `addFavorite`, `removeFavorite`, `toggleFavorite`, `isFavorite`, dan `clearFavorites` yang dapat diakses lintas halaman (`BookDetailPage`, `FavoritesPage`, `Navbar`, `NotesPage`) dan disinkronkan ke `localStorage`.
3. **Server State**
   - Mengelola data dari API Open Library melalui hook `useBooks` dan `useBookDetail` yang mengembalikan `{ data, loading, error, refetch }` lengkap dengan pembatalan *request* otomatis menggunakan `AbortController`.
4. **URL State (`useSearchParams`)**
   - Menyimpan parameter pencarian dan filter langsung di URL: `/buku?q=...&subject=...&sort=...&page=...` sehingga hasil pencarian mudah dibagikan dan terjaga saat menekan tombol *Back* browser.
5. **Form State (Controlled Components)**
   - Mengelola nilai input (`name`, `bookTitle`, `note`), status sentuh per kolom (`touched`), dan validasi *real-time* pada komponen `NoteForm`.

---

## 3. API dan Data Fetching

Seluruh pemanggilan API dipisahkan di dalam `src/services/bookService.js` menggunakan `fetch` ke **Open Library Public API** (tanpa API key):

- **Pencarian, Filter, Sort, & Pagination (Server-side):**
  `GET https://openlibrary.org/search.json?q={query}&subject={subject}&sort={sort}&page={page}&limit=12&fields=...`
- **Detail Buku:**
  `GET https://openlibrary.org/works/{id}.json`
- **Detail Penulis & Rating:**
  `GET https://openlibrary.org/authors/{id}.json` dan `GET https://openlibrary.org/works/{id}/ratings.json`
- **Sampul Buku:**
  `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg` (atau `-L.jpg` di halaman detail; menampilkan sampul placeholder jika tidak tersedia).

Setiap proses *fetching* menangani 3 kondisi UI: **Loading** (`BookGridSkeleton` / `Loading`), **Error** (`ErrorMessage` dengan tombol *Coba lagi*), dan **Empty State** (`EmptyState` saat hasil kosong).

---

## 4. Custom Hooks

Logika aplikasi dipisahkan ke dalam folder `src/hooks/`:

| Custom Hook | Fungsi |
|---|---|
| `useFetch` | Hook generik pengambil data API (`data`, `loading`, `error`, `refetch`) dengan `AbortController` |
| `useBooks` | Mengambil daftar buku berdasarkan parameter `q`, `subject`, `sort`, dan `page` |
| `useBookDetail` | Mengambil detail buku, penulis, dan rating berdasarkan `id` |
| `useDebounce` | Menunda perubahan kata kunci pencarian selama 500 ms agar tidak membanjiri permintaan API |
| `useLocalStorage` | Menyimpan dan membaca state secara persisten di `localStorage` |
| `useFavorites` | Mengakses `FavoriteContext` untuk pengelolaan buku favorit |
| `useNotes` | Mengelola penambahan dan penghapusan catatan baca di `localStorage` |

---

## 5. Struktur Folder

Kode menerapkan *separation of concerns* (memisahkan tampilan UI, logika/state, dan akses API):

```
src/
├─ components/          # Reusable UI components
│  ├─ BookCard.jsx
│  ├─ BookCover.jsx
│  ├─ BookGridSkeleton.jsx
│  ├─ EmptyState.jsx
│  ├─ ErrorMessage.jsx
│  ├─ FavoriteButton.jsx
│  ├─ Icon.jsx
│  ├─ Loading.jsx
│  ├─ Navbar.jsx
│  ├─ NoteForm.jsx
│  ├─ NoteList.jsx
│  ├─ Pagination.jsx
│  ├─ SearchBar.jsx
│  ├─ SortSelect.jsx
│  └─ SubjectFilter.jsx
├─ context/             # Global state (Context API)
│  └─ FavoriteContext.jsx
├─ hooks/               # Custom hooks (logika & state)
│  ├─ useBookDetail.js
│  ├─ useBooks.js
│  ├─ useDebounce.js
│  ├─ useFavorites.js
│  ├─ useFetch.js
│  ├─ useLocalStorage.js
│  └─ useNotes.js
├─ layouts/             # Layout pembungkus nested route
│  └─ MainLayout.jsx
├─ pages/               # Halaman utama aplikasi
│  ├─ HomePage.jsx
│  ├─ BookListPage.jsx
│  ├─ BookDetailPage.jsx
│  ├─ FavoritesPage.jsx
│  ├─ NotesPage.jsx
│  └─ NotFoundPage.jsx
├─ services/            # Pemanggilan API & konstanta
│  ├─ bookService.js
│  └─ constants.js
├─ App.jsx              # Konfigurasi routing
├─ main.jsx             # Entry point React
└─ index.css            # Stylesheet utama
```

---

## 6. Screenshot Tampilan Aplikasi

| Halaman Utama | Detail Data Buku |
|:---:|:---:|
| ![Halaman Utama](screenshots/halaman-utama.png) | ![Detail Buku](screenshots/detail-buku.png) |

| Fitur Pencarian & Filter | Fitur Favorit | Fitur Catatan & Validasi |
|:---:|:---:|:---:|
| ![Fitur Pencarian](screenshots/fitur-pencarian.png) | ![Fitur Favorit](screenshots/fitur-favorit.png) | ![Fitur Catatan](screenshots/fitur-catatan.png) |

---

## Cara Menjalankan di Lokal

```bash
npm install
npm run dev      # menjalankan server development
npm run build    # membuat build produksi di folder dist/
```
