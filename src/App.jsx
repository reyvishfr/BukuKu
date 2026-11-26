import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import BookListPage from './pages/BookListPage.jsx';
import BookDetailPage from './pages/BookDetailPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Definisi routing: semua halaman dibungkus MainLayout (nested route)
function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="buku" element={<BookListPage />} />
        <Route path="buku/:id" element={<BookDetailPage />} />
        <Route path="favorit" element={<FavoritesPage />} />
        <Route path="catatan" element={<NotesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;

