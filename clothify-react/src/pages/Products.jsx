import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PRODUCTS from '../data/products';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import Toast from '../components/Toast';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['clothes', 'shoes', 'pants', 'shorts', 'bags'];

export default function Products() {
  const location = useLocation();
  const { recentlyViewed } = useApp();
  const params = new URLSearchParams(location.search);
  const filterParam = params.get('filter');

  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState(filterParam ? [filterParam] : []);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const toggleFilter = (cat) => {
    setActiveFilters(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  let filtered = PRODUCTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeFilters.length === 0 || activeFilters.includes(p.category);
    const matchPrice = p.price <= maxPrice;
    return matchSearch && matchCat && matchPrice;
  });

  if (sort === 'price-asc')  filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'name')       filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'rating')     filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const showToast = () => { setToast(true); setTimeout(() => setToast(false), 2000); };

  return (
    <div className="products-page">
      {/* Sidebar */}
      <aside className="sidebar">
        <h3 className="sidebar-title">Search</h3>
        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <h3 className="sidebar-title">Categories</h3>
        <div className="filter-group">
          {CATEGORIES.map(cat => (
            <label key={cat} className="filter-label">
              <input
                type="checkbox"
                checked={activeFilters.includes(cat)}
                onChange={() => toggleFilter(cat)}
              />
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </label>
          ))}
        </div>

        <h3 className="sidebar-title">Price Range</h3>
        <input
          type="range" min="0" max="3000" value={maxPrice}
          className="range-slider"
          onChange={e => setMaxPrice(parseInt(e.target.value))}
        />
        <div className="price-labels">
          <span>₱0</span>
          <span>₱{maxPrice.toLocaleString()}</span>
        </div>

        <h3 className="sidebar-title" style={{marginTop:'1.5rem'}}>Sort By</h3>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name">Name A–Z</option>
          <option value="rating">Top Rated</option>
        </select>

        {activeFilters.length > 0 && (
          <button
            className="btn-ghost full-width"
            style={{marginTop:'1rem'}}
            onClick={() => { setActiveFilters([]); setSearch(''); setMaxPrice(3000); setSort('default'); }}
          >
            Clear Filters
          </button>
        )}
      </aside>

      {/* Main Grid */}
      <main className="products-main">
        <div className="products-header">
          <h2>Our Products</h2>
          <span className="product-count">{filtered.length} items</span>
        </div>

        {loading ? (
          <div className="products-grid">
            {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <span>😕</span>
            <p>No products match your filters.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onView={showToast} />
            ))}
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <div style={{marginTop:'3rem'}}>
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.5rem',marginBottom:'1.25rem'}}>Recently Viewed</h3>
            <div className="recent-grid">
              {recentlyViewed.map(p => (
                <div key={p.id} className="recent-card">
                  <img src={p.image} alt={p.name} />
                  <div className="recent-card-info">
                    <p className="recent-card-name">{p.name}</p>
                    <p className="recent-card-price">₱{p.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Toast message="Added to cart!" show={toast} />
    </div>
  );
}
