import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import { Cart, Checkout, Confirmation, Wishlist, Blog, About } from './pages/Pages';
import './index.css';

function AppContent() {
  const { darkMode } = useApp();
  return (
    <div className={darkMode ? 'dark' : ''} style={{minHeight:'100vh',display:'flex',flexDirection:'column',background:'var(--bg)',color:'var(--text)'}}>
      <Navbar />
      <main style={{flex:1}}>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/products"    element={<Products />} />
          <Route path="/cart"        element={<Cart />} />
          <Route path="/checkout"    element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/wishlist"    element={<Wishlist />} />
          <Route path="/blog"        element={<Blog />} />
          <Route path="/about"       element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}
