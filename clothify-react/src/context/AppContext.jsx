import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('clf_cart') || '[]'));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('clf_wishlist') || '[]'));
  const [recentlyViewed, setRecentlyViewed] = useState(() => JSON.parse(localStorage.getItem('clf_recent') || '[]'));
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => { localStorage.setItem('clf_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('clf_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('clf_recent', JSON.stringify(recentlyViewed)); }, [recentlyViewed]);

  // Cart
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
  );
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Wishlist
  const toggleWishlist = (product) => {
    setWishlist(prev =>
      prev.find(i => i.id === product.id)
        ? prev.filter(i => i.id !== product.id)
        : [...prev, product]
    );
  };
  const isWishlisted = (id) => wishlist.some(i => i.id === id);

  // Recently Viewed
  const addRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(i => i.id !== product.id);
      return [product, ...filtered].slice(0, 6);
    });
  };

  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal,
      wishlist, toggleWishlist, isWishlisted,
      recentlyViewed, addRecentlyViewed,
      darkMode, setDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
