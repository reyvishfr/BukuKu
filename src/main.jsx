import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { FavoriteProvider } from './context/FavoriteContext.jsx';
import './index.css';

// Titik masuk aplikasi: Router + Provider favorit membungkus seluruh App
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* basename mengikuti `base` di vite.config.js (penting jika dipasang di subfolder) */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <FavoriteProvider>
        <App />
      </FavoriteProvider>
    </BrowserRouter>
  </React.StrictMode>
);
