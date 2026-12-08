import { useEffect, useState } from 'react';
import { categories, products, slides, features } from './data.js';

const money = (n) => `৳${n.toLocaleString('en-US')}`;

function TopBar({ query, setQuery, cartCount, onCart, user, onAuth, onLogout }) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#" className="logo">Nexora<span>Shop</span></a>
        <div className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products..."
            aria-label="Search products"
          />
        </div>
        <div className="nav-actions">
          {user ? (
            <div className="account-menu">
              <span className="user-name">Hi, {user.name}</span>
              <button className="logout-btn" onClick={onLogout}>Logout</button>
            </div>
          ) : (
            <>
              <button className="auth-btn login-btn" onClick={() => onAuth('login')}>Login</button>
              <button className="auth-btn signup-btn" onClick={() => onAuth('signup')}>Sign Up</button>
            </>
          )}
          <button className="cart-btn" onClick={onCart}>Cart ({cartCount})</button>
        </div>
      </div>
    </header>
  );
}

function CategoryNav({ active, setActive }) {
  const items = [{ id: 'all', name: 'All Products' }, ...categories];
  return (
    <nav className="catnav">
      <div className="container catnav-inner">
        {items.map((c) => (
          <button
            key={c.id}
            className={active === c.id ? 'active' : ''}
            onClick={() => setActive(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>
    </nav>
  );
}

function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const go = (dir) => setIndex((i) => (i + dir + slides.length) % slides.length);
  const s = slides[index];

  return (
    <section className="hero container">
      <div
        className="hero-slide"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.78) 42%, rgba(255,255,255,.12) 100%), url("${s.image}")`,
        }}
      >
        <div>
          <h1>{s.title}</h1>
          <p>{s.subtitle}</p>
          <a href="#products" className="btn">Shop now</a>
        </div>
      </div>
      <button className="hero-arrow left" onClick={() => go(-1)} aria-label="Previous">‹</button>
      <button className="hero-arrow right" onClick={() => go(1)} aria-label="Next">›</button>
      <div className="dots">
        {slides.map((_, i) => (
          <span key={i} className={i === index ? 'dot on' : 'dot'} onClick={() => setIndex(i)} />
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="container features">
      {features.map((f) => (
        <div key={f.title} className="feature">
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </div>
      ))}
    </section>
  );
}

function ProductCard({ product, onAdd, badge }) {
  const off = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
  return (
    <article className="card">
      {badge && <span className="badge">{badge}</span>}
      <div className="card-img" style={{ backgroundColor: product.color }}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="card-body">
        <h4>{product.name}</h4>
        <div className="price">
          <strong>{money(product.price)}</strong>
          {product.oldPrice && <s>{money(product.oldPrice)}</s>}
          {off > 0 && <em>-{off}%</em>}
        </div>
        <button className="btn full" onClick={() => onAdd(product.id)}>Add to cart</button>
      </div>
    </article>
  );
}

function ProductSection({ id, title, tag, badge, onAdd }) {
  const items = products.filter((p) => p.tags.includes(tag));
  if (!items.length) return null;
  return (
    <section id={id} className="container section">
      <h2>{title}</h2>
      <div className="grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} badge={badge} />
        ))}
      </div>
    </section>
  );
}

function CartDrawer({ open, cart, onClose, onQty }) {
  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === Number(id)), qty }))
    .filter((i) => i.product);
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <>
      <div className={`overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`}>
        <div className="drawer-head">
          <h3>Your cart</h3>
          <button onClick={onClose} aria-label="Close cart">×</button>
        </div>
        {items.length === 0 && <p className="muted">Your cart is empty.</p>}
        {items.map(({ product, qty }) => (
          <div key={product.id} className="line">
            <img className="cart-thumb" src={product.image} alt="" />
            <div>
              <strong>{product.name}</strong>
              <div className="muted">{money(product.price)}</div>
            </div>
            <div className="qty">
              <button onClick={() => onQty(product.id, -1)}>−</button>
              <span>{qty}</span>
              <button onClick={() => onQty(product.id, 1)}>+</button>
            </div>
          </div>
        ))}
        <div className="drawer-foot">
          <div className="total"><span>Total</span><strong>{money(total)}</strong></div>
          <button className="btn full" disabled={!items.length}>Checkout (demo)</button>
        </div>
      </aside>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>NexoraShop</h4>
          <p>Your everyday online marketplace for fashion, tech and home.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>{categories.map((c) => <li key={c.id}>{c.name}</li>)}</ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul><li>About us</li><li>Contact</li><li>Returns</li><li>Privacy policy</li></ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul><li>+880 1XXX-XXXXXX</li><li>hello@example.com</li><li>Dhaka, Bangladesh</li></ul>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} NexoraShop. All rights reserved.</div>
    </footer>
  );
}

function MobileNav({ onCart, cartCount }) {
  return (
    <nav className="mobile-nav">
      <a href="#top">Home</a>
      <a href="#products">Products</a>
      <button onClick={onCart}>Cart ({cartCount})</button>
    </nav>
  );
}

function AuthModal({ open, initialMode, onClose, onLogin }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) setMode(initialMode);
    setError('');
  }, [open, initialMode]);

  if (!open) return null;

  const submit = (event) => {
    event.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    const savedUsers = JSON.parse(localStorage.getItem('nexora-users') || '[]');

    if (mode === 'signup') {
      if (name.trim().length < 2) return setError('Please enter your name.');
      if (!cleanEmail.includes('@')) return setError('Please enter a valid email.');
      if (password.length < 6) return setError('Password must be at least 6 characters.');
      if (savedUsers.some((account) => account.email === cleanEmail)) {
        return setError('An account already exists for this email. Please login.');
      }

      const account = { name: name.trim(), email: cleanEmail, password };
      localStorage.setItem('nexora-users', JSON.stringify([...savedUsers, account]));
      onLogin({ name: account.name, email: account.email });
      return;
    }

    const account = savedUsers.find(
      (item) => item.email === cleanEmail && item.password === password
    );

    if (!account) return setError('Incorrect email or password.');
    onLogin({ name: account.name, email: account.email });
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  return (
    <>
      <div className="auth-overlay" onClick={onClose} />
      <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="auth-close" onClick={onClose} aria-label="Close">×</button>
        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>Login</button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')}>Sign Up</button>
        </div>
        <h2 id="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <p className="auth-subtitle">
          {mode === 'login' ? 'Login to continue shopping.' : 'Join NexoraShop today.'}
        </p>
        <form className="auth-form" onSubmit={submit}>
          {mode === 'signup' && (
            <label>
              Full name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" />
            </label>
          )}
          <label>
            Email address
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button className="btn auth-submit" type="submit">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
      </div>
    </>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  useEffect(() => {
    const savedSession = localStorage.getItem('nexora-session');
    if (savedSession) setUser(JSON.parse(savedSession));
  }, []);

  const login = (userData) => {
    localStorage.setItem('nexora-session', JSON.stringify(userData));
    setUser(userData);
    setAuthOpen(false);
  };

  const logout = () => {
    localStorage.removeItem('nexora-session');
    setUser(null);
  };

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const changeQty = (id, delta) =>
    setCart((c) => {
      const next = (c[id] || 0) + delta;
      const copy = { ...c };
      if (next <= 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const searching = query.trim() !== '' || category !== 'all';
  const results = products.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div id="top" className="app">
      <TopBar query={query} setQuery={setQuery} cartCount={cartCount} onCart={() => setCartOpen(true)} user={user} onAuth={(mode) => { setAuthMode(mode); setAuthOpen(true); }} onLogout={logout} />
      <CategoryNav active={category} setActive={(id) => { setCategory(id); setQuery(''); }} />

      {searching ? (
        <section id="products" className="container section">
          <h2>{results.length ? `Results (${results.length})` : 'No products found'}</h2>
          <div className="grid">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        </section>
      ) : (
        <>
          <HeroSlider />
          <Features />
          <ProductSection id="products" title="Best Selling" tag="best" badge="HOT" onAdd={addToCart} />
          <ProductSection title="New Arrivals" tag="new" badge="NEW" onAdd={addToCart} />
          <ProductSection title="Today's Deals" tag="deal" badge="DEAL" onAdd={addToCart} />
          <ProductSection title="Featured" tag="featured" onAdd={addToCart} />
        </>
      )}

      <Footer />
      <MobileNav onCart={() => setCartOpen(true)} cartCount={cartCount} />
      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onQty={changeQty} />
      <AuthModal open={authOpen} initialMode={authMode} onClose={() => setAuthOpen(false)} onLogin={login} />
    </div>
  );
}
