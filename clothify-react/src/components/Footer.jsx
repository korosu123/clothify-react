import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand-name">Clothify</div>
          <p className="footer-desc">Premium streetwear and timeless fashion essentials, crafted for those who lead. Based in the Philippines, shipping nationwide.</p>
          <div className="footer-social">
            <button className="social-btn">📘</button>
            <button className="social-btn">📸</button>
            <button className="social-btn">🐦</button>
            <button className="social-btn">▶️</button>
          </div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/wishlist">Wishlist</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">📧 hello@clothify.ph</a></li>
            <li><a href="#">📞 +63 912 345 6789</a></li>
            <li><a href="#">📍 Quezon City, Metro Manila</a></li>
            <li><a href="#">Mon–Sat, 9AM–6PM</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Clothify. All rights reserved. Made with ❤️ in the Philippines.</p>
      </div>
    </footer>
  );
}
