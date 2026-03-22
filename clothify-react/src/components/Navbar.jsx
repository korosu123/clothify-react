import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { cartCount, wishlist, darkMode, setDarkMode } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <button className="navbar-brand" onClick={() => navigate('/')} style={{background:'none',border:'none',cursor:'pointer'}}>
        Clothify
      </button>
      <div className="nav-links">
        <button className={isActive('/')} onClick={() => navigate('/')}>Home</button>
        <button className={isActive('/products')} onClick={() => navigate('/products')}>Products</button>
        <button className={isActive('/wishlist')} onClick={() => navigate('/wishlist')}>
          Wishlist {wishlist.length > 0 && <span style={{color:'var(--gold)'}}>({wishlist.length})</span>}
        </button>
        <button className={isActive('/blog')} onClick={() => navigate('/blog')}>Blog</button>
        <button className={isActive('/about')} onClick={() => navigate('/about')}>About</button>
        <button className="dark-toggle" onClick={() => setDarkMode(d => !d)}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      <button className="cart-btn" onClick={() => navigate('/cart')}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </nav>
  );
}
