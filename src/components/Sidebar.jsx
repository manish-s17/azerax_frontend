import { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Flame, BookOpen, Newspaper, Heart, ShoppingCart,
  BookMarked, LogIn, LogOut, ChevronRight, X, User,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to: '/',         icon: Home,       label: 'Home'     },
  { to: '/trending', icon: Flame,      label: 'Trending' },
  { to: '/manga',    icon: BookOpen,   label: 'Manga'    },
  { to: '/news',     icon: Newspaper,  label: 'News'     },
];

const LIBRARY = [
  { to: '/wishlist', icon: Heart,      label: 'Wishlist' },
  { to: '/reading',  icon: BookMarked, label: 'Reading'  },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const { cart } = useCart();
  const { isLoggedIn, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => { onCloseMobile?.(); }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const Item = ({ to, icon: Icon, label, badge }) => (
    <NavLink
      to={to}
      onClick={() => { if (mobileOpen) onCloseMobile(); }}
      className={({ isActive }) => `sb-item ${isActive ? 'active' : ''}`}
    >
      <span className="sb-icon-wrap"><Icon size={20} strokeWidth={1.8} /></span>
      <AnimatePresence>
        {(expanded || mobileOpen) && (
          <motion.span
            className="sb-label"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      {badge > 0 && <span className="sb-badge">{badge}</span>}
    </NavLink>
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="sb-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobile}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`sidebar ${mobileOpen ? 'mobile-open' : ''} ${expanded ? 'expanded' : ''}`}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        animate={{ width: (expanded || mobileOpen) ? 220 : 64 }}
        transition={{ type: 'spring', stiffness: 340, damping: 32 }}
      >
        {mobileOpen && (
          <button className="sb-close-btn" onClick={onCloseMobile}>
            <X size={18} />
          </button>
        )}

        {/* Logo */}
        <div className="sb-logo-wrap">
          <div className="sb-logo-icon">A</div>
          <AnimatePresence>
            {(expanded || mobileOpen) && (
              <motion.span className="sb-logo-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                AEZARX
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="sb-divider" />

        <nav className="sb-nav">
          {NAV.map(n => <Item key={n.to} {...n} />)}
        </nav>

        <div className="sb-divider" />

        <AnimatePresence>
          {(expanded || mobileOpen) && (
            <motion.div className="sb-section-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Library
            </motion.div>
          )}
        </AnimatePresence>

        <nav className="sb-nav">
          {LIBRARY.map(n => <Item key={n.to} {...n} />)}
          <Item to="/cart" icon={ShoppingCart} label="Cart" badge={cart.length} />
        </nav>

        <div style={{ flex: 1 }} />
        <div className="sb-divider" />

        {/* Footer — profile or login/logout */}
        <nav className="sb-nav sb-footer-nav">
          {isLoggedIn ? (
            <>
              <NavLink
                to="/profile"
                className={({ isActive }) => `sb-item ${isActive ? 'active' : ''}`}
              >
                <span className="sb-icon-wrap">
                  {user?.avatarUrl
                    ? <img src={user.avatarUrl} style={{ width: 22, height: 22, borderRadius: '50%', objectFit: 'cover' }} />
                    : <User size={20} strokeWidth={1.8} />
                  }
                </span>
                <AnimatePresence>
                  {(expanded || mobileOpen) && (
                    <motion.span className="sb-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      {user?.username || 'Profile'}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>

              <button className="sb-item sb-logout" onClick={handleLogout}>
                <span className="sb-icon-wrap"><LogOut size={20} strokeWidth={1.8} /></span>
                <AnimatePresence>
                  {(expanded || mobileOpen) && (
                    <motion.span className="sb-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Logout
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </>
          ) : (
            <>
              <Item to="/login" icon={LogIn} label="Login" />
              <Item to="/register" icon={User} label="Register" />
            </>
          )}
        </nav>

        {!expanded && !mobileOpen && (
          <div className="sb-expand-hint"><ChevronRight size={12} /></div>
        )}
      </motion.aside>
    </>
  );
}
