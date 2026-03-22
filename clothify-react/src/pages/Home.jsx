import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PRODUCTS from '../data/products';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { useApp } from '../context/AppContext';
import Toast from '../components/Toast';

export default function Home() {
  const navigate = useNavigate();
  const { recentlyViewed } = useApp();
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(false);
  const featured = PRODUCTS.slice(0, 3);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const categories = [
    { label: 'Clothes', icon: '👕', value: 'clothes' },
    { label: 'Shoes',   icon: '👟', value: 'shoes' },
    { label: 'Pants',   icon: '👖', value: 'pants' },
    { label: 'Shorts',  icon: '🩳', value: 'shorts' },
    { label: 'Bags',    icon: '👜', value: 'bags' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">New Collection 2026</p>
          <h1 className="hero-title">Elevate<br /><em>Your Style</em></h1>
          <p className="hero-sub">Premium streetwear and timeless fashion essentials, crafted for those who lead.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>Shop Now</button>
        </div>
        <div className="hero-visual">
          <div className="hero-blob"></div>
          <div className="hero-badge">
            <span className="badge-num">500+</span>
            <span className="badge-label">Styles</span>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="section-header">
          <h2>Featured Collection</h2>
          <button className="see-all" onClick={() => navigate('/products')}>View All →</button>
        </div>
        <div className="products-grid">
          {loading
            ? Array(3).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : featured.map(p => (
                <ProductCard key={p.id} product={p} onView={() => showToast()} />
              ))
          }
        </div>
      </section>

      {/* Categories */}
      <section className="section" style={{paddingTop:0}}>
        <h2 style={{fontFamily:'var(--font-display)',fontSize:'2rem',marginBottom:'1.5rem'}}>Shop by Category</h2>
        <div className="category-strip">
          {categories.map(c => (
            <button key={c.value} className="cat-card" onClick={() => navigate(`/products?filter=${c.value}`)}>
              <span className="cat-icon">{c.icon}</span>
              <span>{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="recently-viewed">
          <h3>Recently Viewed</h3>
          <div className="recent-grid">
            {recentlyViewed.map(p => (
              <div key={p.id} className="recent-card" onClick={() => navigate('/products')}>
                <img src={p.image} alt={p.name} />
                <div className="recent-card-info">
                  <p className="recent-card-name">{p.name}</p>
                  <p className="recent-card-price">₱{p.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <Toast message="Added to cart!" show={toast} />
    </div>
  );
}
