import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// ── Cart ─────────────────────────────────────────────────────────
export function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal } = useApp();
  const navigate = useNavigate();
  const shipping = cart.length > 0 ? 150 : 0;

  return (
    <div className="cart-page">
      <h2 className="page-title">Your Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <span>🛒</span>
              <p>Your cart is empty.</p>
              <button className="btn-primary" onClick={() => navigate('/products')}>Start Shopping</button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-img">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-cat">{item.category}</p>
                <p className="cart-item-price">₱{item.price.toLocaleString()}</p>
              </div>
              <div className="cart-item-controls">
                <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                <span className="qty-num">{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>₱{cartTotal.toLocaleString()}</span></div>
          <div className="summary-row"><span>Shipping</span><span>₱{shipping}</span></div>
          <div className="summary-row summary-total"><span>Total</span><span>₱{(cartTotal + shipping).toLocaleString()}</span></div>
          <button
            className="btn-primary full-width"
            style={{marginTop:'1rem'}}
            onClick={() => navigate('/checkout')}
            disabled={cart.length === 0}
          >
            Proceed to Checkout
          </button>
          <button className="btn-ghost full-width" style={{marginTop:'.75rem'}} onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Checkout ──────────────────────────────────────────────────────
export function Checkout() {
  const { cart, cartTotal, clearCart } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState('cod');
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', address:'', city:'', province:'', zip:'' });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const goStep2 = () => {
    const req = ['firstName','lastName','email','address','city'];
    if (req.every(k => form[k].trim())) setStep(2);
  };

  const placeOrder = () => { clearCart(); navigate('/confirmation'); };

  const payOptions = [
    { value: 'cod',   icon: '💵', name: 'Cash on Delivery', desc: 'Pay when you receive your order' },
    { value: 'gcash', icon: '📱', name: 'GCash',            desc: 'Pay via GCash mobile wallet' },
    { value: 'card',  icon: '💳', name: 'Credit/Debit Card', desc: 'Visa, Mastercard accepted' },
  ];

  return (
    <div className="checkout-page">
      <div className="checkout-steps">
        <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
          <span className="step-num">1</span><span className="step-label">Shipping</span>
        </div>
        <div className="step-line"></div>
        <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
          <span className="step-num">2</span><span className="step-label">Payment</span>
        </div>
        <div className="step-line"></div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <span className="step-num">3</span><span className="step-label">Review</span>
        </div>
      </div>

      <div className="checkout-layout">
        <div className="checkout-forms">
          {step === 1 && (
            <>
              <h3>Shipping Information</h3>
              <div className="form-grid">
                {[['firstName','First Name','Juan'],['lastName','Last Name','dela Cruz']].map(([k,l,p]) => (
                  <div key={k} className="form-group">
                    <label>{l}</label>
                    <input value={form[k]} onChange={e => update(k, e.target.value)} placeholder={p} />
                  </div>
                ))}
                <div className="form-group full"><label>Email</label><input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="juan@example.com" /></div>
                <div className="form-group full"><label>Phone</label><input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+63 912 345 6789" /></div>
                <div className="form-group full"><label>Address</label><input value={form.address} onChange={e => update('address', e.target.value)} placeholder="123 Rizal St." /></div>
                <div className="form-group"><label>City</label><input value={form.city} onChange={e => update('city', e.target.value)} placeholder="Quezon City" /></div>
                <div className="form-group"><label>Province</label><input value={form.province} onChange={e => update('province', e.target.value)} placeholder="Metro Manila" /></div>
                <div className="form-group"><label>ZIP</label><input value={form.zip} onChange={e => update('zip', e.target.value)} placeholder="1100" /></div>
              </div>
              <button className="btn-primary" onClick={goStep2}>Continue to Payment →</button>
            </>
          )}

          {step === 2 && (
            <>
              <h3>Payment Method</h3>
              <div className="payment-options">
                {payOptions.map(o => (
                  <div key={o.value} className={`payment-card ${payment === o.value ? 'selected' : ''}`} onClick={() => setPayment(o.value)}>
                    <span className="payment-icon">{o.icon}</span>
                    <div><p className="payment-name">{o.name}</p><p className="payment-desc">{o.desc}</p></div>
                  </div>
                ))}
              </div>
              <div style={{display:'flex',gap:'1rem',marginTop:'1.5rem'}}>
                <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3>Review Your Order</h3>
              {cart.map(item => (
                <div key={item.id} className="review-row">
                  <span>{item.name} × {item.qty}</span>
                  <span>₱{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div className="review-info-block">
                <p><strong>Ship to:</strong> {form.firstName} {form.lastName}</p>
                <p>{form.address}, {form.city}</p>
                <p><strong>Payment:</strong> {payOptions.find(o => o.value === payment)?.name}</p>
              </div>
              <div style={{display:'flex',gap:'1rem',marginTop:'1.5rem'}}>
                <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
                <button className="btn-primary" onClick={placeOrder}>Place Order ✓</button>
              </div>
            </>
          )}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          {cart.map(item => (
            <div key={item.id} className="summary-row">
              <span>{item.name} ×{item.qty}</span>
              <span>₱{(item.price * item.qty).toLocaleString()}</span>
            </div>
          ))}
          <div className="summary-row" style={{marginTop:'.5rem'}}><span>Subtotal</span><span>₱{cartTotal.toLocaleString()}</span></div>
          <div className="summary-row"><span>Shipping</span><span>₱150</span></div>
          <div className="summary-row summary-total"><span>Total</span><span>₱{(cartTotal + 150).toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
}

// ── Confirmation ──────────────────────────────────────────────────
export function Confirmation() {
  const navigate = useNavigate();
  const orderNum = 'CLF-' + Math.random().toString(36).substr(2,8).toUpperCase();
  const delivery = new Date();
  delivery.setDate(delivery.getDate() + 4);

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirm-icon">✅</div>
        <h2 className="confirm-title">Order Confirmed!</h2>
        <p className="confirm-msg">Thank you for your purchase. Your order is on its way!</p>
        <div className="order-number"><span>Order # </span><strong>{orderNum}</strong></div>
        <div className="confirm-details">
          <div className="confirm-row"><span>Estimated Delivery</span><strong>{delivery.toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</strong></div>
          <div className="confirm-row"><span>Status</span><strong className="status-badge">Processing</strong></div>
        </div>
        <div className="confirm-actions">
          <button className="btn-primary" onClick={() => navigate('/products')}>Continue Shopping</button>
          <button className="btn-ghost" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    </div>
  );
}

// ── Wishlist ──────────────────────────────────────────────────────
export function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const navigate = useNavigate();

  return (
    <div className="wishlist-page">
      <h2 className="page-title">My Wishlist ❤️</h2>
      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <span>🤍</span>
          <p>Your wishlist is empty.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>Browse Products</button>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-img-wrap">
                <img src={p.image} alt={p.name} />
                <button className="wishlist-btn active" onClick={() => toggleWishlist(p)}>❤️</button>
              </div>
              <div className="product-info">
                <span className="product-cat">{p.category}</span>
                <h3 className="product-name">{p.name}</h3>
                <p className="product-price">₱{p.price.toLocaleString()}</p>
                <button className="btn-add" onClick={() => addToCart(p)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Blog ──────────────────────────────────────────────────────────
export function Blog() {
  const posts = [
    { tag: 'Trends',       title: 'Fashion Trends 2026',            date: 'March 1, 2026',    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80', body: 'Streetwear continues to dominate the fashion scene, blending comfort with bold design. Oversized fits and sustainable fabrics are the highlights of this year\'s collections.' },
    { tag: 'Footwear',     title: 'Top 10 Sneakers of 2026',        date: 'Feb 15, 2026',     img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80', body: 'Sneakers remain a staple in modern fashion. This year\'s lineup features bold colors, chunky soles, and eco-friendly materials that don\'t compromise on style.' },
    { tag: 'Sustainability', title: 'The Rise of Sustainable Fashion', date: 'Jan 28, 2026', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=700&q=80', body: 'More consumers are prioritizing sustainability in their purchasing decisions. From capsule wardrobes to secondhand markets, the industry is shifting.' },
  ];

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <h1>The Edit</h1>
        <p>Style insights, trend reports, and fashion stories.</p>
      </div>
      <div className="blog-layout">
        <main>
          {posts.map((p, i) => (
            <article key={i} className="blog-card">
              <div className="blog-cover"><img src={p.img} alt={p.title} /></div>
              <div className="blog-body">
                <span className="blog-tag">{p.tag}</span>
                <h2>{p.title}</h2>
                <p className="blog-date">{p.date}</p>
                <p>{p.body}</p>
                <a href="#" className="blog-read-more">Read More →</a>
              </div>
            </article>
          ))}
        </main>
        <aside className="blog-sidebar">
          <div className="blog-sidebar-card">
            <h4>Recent Posts</h4>
            <ul className="recent-posts">
              {['Streetwear Essentials','Sustainable Fabrics Explained','Minimalist Wardrobe Guide','How to Style a Tote Bag'].map(t => (
                <li key={t}><a href="#">{t}</a></li>
              ))}
            </ul>
          </div>
          <div className="blog-sidebar-card">
            <h4>Categories</h4>
            <div className="tag-cloud">
              {['Trends','Footwear','Bags','Sustainability','Styling Tips'].map(t => (
                <a key={t} href="#" className="tag">{t}</a>
              ))}
            </div>
          </div>
          <div className="blog-sidebar-card newsletter-card">
            <h4>Stay Updated</h4>
            <p>Get the latest fashion trends in your inbox.</p>
            <input type="email" placeholder="your@email.com" className="newsletter-input" />
            <button className="btn-primary" style={{width:'100%',marginTop:'.75rem'}}>Subscribe</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ── About ─────────────────────────────────────────────────────────
export function About() {
  return (
    <div className="about-page">
      <h1>About Clothify</h1>
      <p>Clothify is a Philippine-based fashion brand built for the modern individual — someone who values style, quality, and self-expression. We curate premium streetwear and timeless fashion essentials that elevate everyday looks.</p>
      <h2>Our Story</h2>
      <p>Founded in 2024, Clothify started as a small passion project by a group of fashion-forward Filipinos who believed that great style shouldn't cost a fortune. Today, we serve hundreds of customers nationwide with a growing collection of clothing, footwear, and accessories.</p>
      <h2>Our Values</h2>
      <div className="about-values">
        <div className="value-card"><div className="value-icon">✨</div><h3>Quality First</h3><p>Every piece is carefully selected to ensure lasting quality and style.</p></div>
        <div className="value-card"><div className="value-icon">🌱</div><h3>Sustainability</h3><p>We're committed to eco-friendly practices and ethical sourcing.</p></div>
        <div className="value-card"><div className="value-icon">🤝</div><h3>Community</h3><p>Building a community of style-conscious Filipinos who inspire each other.</p></div>
      </div>
      <h2>Contact Us</h2>
      <p>📧 hello@clothify.ph</p>
      <p>📞 +63 912 345 6789</p>
      <p>📍 Quezon City, Metro Manila, Philippines</p>
    </div>
  );
}
