import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import useFavorites from '../hooks/useFavorites.js';
import Icon from './Icon.jsx';

// Daftar menu navigasi
const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/buku', label: 'Jelajahi' },
  { to: '/favorit', label: 'Favorit' },
  { to: '/catatan', label: 'Catatan' },
];

function Navbar() {
  // Local state: buka/tutup menu di tampilan mobile
  const [isOpen, setIsOpen] = useState(false);
  const { favorites } = useFavorites();

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <Icon name="book" size={16} strokeWidth={2} />
          </span>
          BukuKu
        </Link>

        <nav className={`nav-menu ${isOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
              {/* Jumlah favorit dari global state */}
              {item.to === '/favorit' && favorites.length > 0 && (
                <span className="nav-badge">{favorites.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <Icon name={isOpen ? 'x' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
