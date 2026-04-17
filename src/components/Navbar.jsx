import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../hooks/useCart';

export default function Navbar({ onMenuClick }) {
  const { cart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) { navigate(`/manga?q=${encodeURIComponent(query)}`); setSearchOpen(false); setQuery(''); }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        {/* Hamburger — always visible, sidebar starts closed */}
        <button className="hamburger" onClick={onMenuClick} aria-label="Menu">
          <Menu size={22} strokeWidth={2} />
        </button>
        <span className="nav-logo" onClick={() => navigate('/')}>AEZARX</span>
      </div>

      <div className="nav-right">
        {/* Desktop search */}
        <div className="search-desktop">
          <form onSubmit={handleSearch} className="search-form">
            <Search size={15} className="search-ico" />
            <input
              type="text"
              placeholder="Search manga, books..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="search-field"
            />
          </form>
        </div>

        {/* Mobile search toggle */}
        <button className="icon-btn search-mobile-btn" onClick={() => setSearchOpen(s => !s)}>
          {searchOpen ? <X size={20} /> : <Search size={20} />}
        </button>

        {/* Cart */}
        <button className="icon-btn cart-icon-btn" onClick={() => navigate('/cart')}>
          <ShoppingCart size={20} strokeWidth={1.8} />
          {cart.length > 0 && (
            <motion.span
              key={cart.length}
              className="cart-dot"
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              {cart.length}
            </motion.span>
          )}
        </button>
      </div>

      {/* Mobile search bar drop-down */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="mobile-search-bar"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <form onSubmit={handleSearch} className="mobile-search-form">
              <Search size={16} />
              <input
                autoFocus
                type="text"
                placeholder="Search manga, books..."
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
