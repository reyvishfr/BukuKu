# BukuKu – Katalog Buku Online

Aplikasi web katalog buku berbasis **React + Vite + React Router**, dengan data dari [Open Library API](https://openlibrary.org/developers/api).

🔗 **Demo:** _(isi link website InfinityFree kamu)_

## Fitur

- Pencarian buku berdasarkan judul/penulis (debounce 500 ms)
- Filter subjek, sorting (relevan, terbaru, terlama, rating), dan pagination
- Halaman detail buku (`/buku/:id`)
- Daftar favorit (Context API + localStorage)
- Form catatan baca dengan validasi
- Loading, error (dengan tombol coba lagi), dan empty state
- Responsif untuk mobile dan desktop

## Teknologi

React 18 · React Router v6 · Vite · JavaScript · CSS · Fetch API

## Menjalankan Proyek

```bash
npm install
npm run dev      # mode pengembangan
npm run build    # build produksi ke folder dist/
```

## Struktur Folder

```
src/
├─ components/   # komponen UI reusable
├─ pages/        # halaman (Beranda, Jelajahi, Detail, Favorit, Catatan, 404)
├─ layouts/      # MainLayout (Navbar + Outlet)
├─ hooks/        # custom hooks
├─ services/     # akses API Open Library
└─ context/      # FavoriteContext (global state)
```

## Routing

| Path | Halaman |
|---|---|
| `/` | Beranda |
| `/buku` | Daftar buku (search, filter, sort, pagination) |
| `/buku/:id` | Detail buku (dynamic route) |
| `/favorit` | Buku favorit |
| `/catatan` | Form catatan baca |
| `*` | 404 |

Semua route berada di dalam `MainLayout` (nested route dengan `<Outlet />`).

## Komponen, Props, State, dan Event Handling

### Komponen reusable

| Komponen | Props | Fungsi |
|---|---|---|
| `BookCard` | `book`, `action` | Kartu buku, link ke detail |
| `BookCover` | `coverId`, `title`, `size` | Sampul buku + placeholder jika kosong |
| `SearchBar` | `value`, `onChange`, `onSubmit`, `size` | Input pencarian |
| `SubjectFilter` | `value`, `onChange` | Dropdown filter subjek |
| `SortSelect` | `value`, `onChange` | Dropdown urutan |
| `Pagination` | `currentPage`, `totalPages`, `onPageChange` | Navigasi halaman |
| `FavoriteButton` | `isFavorite`, `onToggle` | Tombol tambah/hapus favorit |
| `Loading` / `ErrorMessage` / `EmptyState` | `message`, `onRetry`, `title`, `icon` | Status data |
| `NoteForm` / `NoteList` | `onSubmit` / `notes`, `onRemove` | Form & daftar catatan |
| `Navbar`, `Icon`, `BookGridSkeleton` | – | Navigasi, ikon SVG, skeleton loading |

### Props
Data dikirim dari parent ke child. Contoh: `BookListPage` mengirim `book` ke `BookCard`, serta `value` dan fungsi `onChange` ke `SearchBar`, `SubjectFilter`, dan `SortSelect`. Komponen-komponen ini hanya menampilkan data dan memanggil fungsi dari props, sehingga bisa dipakai ulang.

### State
| Jenis | Implementasi |
|---|---|
| Local state | `useState` untuk buka/tutup menu mobile (`Navbar`) dan "baca selengkapnya" (detail) |
| Global state | `FavoriteContext` + `useFavorites()` untuk daftar favorit |
| Server state | `useBooks` / `useBookDetail` → `{ data, loading, error, refetch }`, dengan `AbortController` |
| URL state | `useSearchParams` untuk `?q=&subject=&sort=&page=` |
| Form state | Controlled input di `NoteForm` (`values`, `touched`) |

### Event handling
- `onChange` pada input/select → memperbarui state atau URL
- `onSubmit` pada form → validasi lalu menyimpan catatan (`event.preventDefault()`)
- `onBlur` pada input form → menampilkan pesan error per field
- `onClick` → toggle menu, pindah halaman, tambah/hapus favorit, hapus catatan, coba lagi saat error

### Custom hooks
`useFetch`, `useBooks`, `useBookDetail`, `useDebounce`, `useLocalStorage`, `useFavorites`, `useNotes`

### Separation of concerns
- **Tampilan:** `components/`, `pages/`
- **Logika:** `hooks/`, `context/`
- **Akses API:** `services/bookService.js`

## Screenshot

![Beranda](screenshots/beranda.png)
![Daftar buku](screenshots/daftar-buku.png)
![Detail buku](screenshots/detail.png)
![Favorit](screenshots/favorit.png)
![Catatan](screenshots/catatan.png)
