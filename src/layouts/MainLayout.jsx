import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

// Layout utama: navbar di atas, konten halaman (Outlet) di bawahnya
function MainLayout() {
  const { pathname } = useLocation();

  // Gulir ke atas setiap kali pindah halaman
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content container">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
