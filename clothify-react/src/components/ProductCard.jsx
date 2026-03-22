import React from 'react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product, onView }) {
  const { addToCart, toggleWishlist, isWishlisted, addRecentlyViewed } = useApp();

  const handleView = () => {
    addRecentlyViewed(product);
    if (onView) onView(product);
  };

  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');

  return (
    <div className="product-card" onClick={handleView}>
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          className={`wishlist-btn ${isWishlisted(product.id) ? 'active' : ''}`}
          onClick={e => { e.stopPropagation(); toggleWishlist(product); }}
          title={isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isWishlisted(product.id) ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="product-info">
        <span className="product-cat">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <span style={{color:'var(--gold)'}}>{stars}</span>
          <span style={{color:'var(--gray-4)',marginLeft:'.25rem'}}>({product.rating})</span>
        </div>
        <p className="product-price">₱{product.price.toLocaleString()}</p>
        <button
          className="btn-add"
          onClick={e => { e.stopPropagation(); addToCart(product); }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
