import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingCart, BookOpen, Heart } from 'lucide-react';
import { useCart } from '../hooks/useCart';

export default function BookModal({ book, onClose, onRead }) {
  const { addToCart } = useCart();
  if (!book) return null;
  const isManga = book.id < 100;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          className="book-modal"
          initial={{ scale: 0.92, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 24, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        >
          {/* BG blur */}
          <img className="bm-bg" src={book.img} alt="" />
          <div className="bm-bg-overlay" />

          <button className="bm-close" onClick={onClose}><X size={16} /></button>

          <div className="bm-body">
            <img className="bm-poster" src={book.img} alt={book.title} />
            <div className="bm-info">
              <span className="bm-badge">{book.tag}</span>
              <h2 className="bm-title">{book.title}</h2>
              <div className="bm-meta">
                <span className="bm-rating"><Star size={13} fill="#ffd60a" color="#ffd60a" /> {book.rating}</span>
                <span className="bm-price">₹{book.price}</span>
                <span className="bm-genre">{book.genre?.toUpperCase()}</span>
              </div>
              <p className="bm-desc">{book.desc}</p>
              <div className="bm-actions">
                {isManga && (
                  <button className="bm-btn-primary" onClick={() => { onClose(); onRead?.(book); }}>
                    <BookOpen size={15} /> Read Manga
                  </button>
                )}
                <button className="bm-btn-secondary" onClick={() => addToCart(book)}>
                  <ShoppingCart size={15} /> Add to Cart
                </button>
                <button className="bm-btn-ghost"><Heart size={15} /> Wishlist</button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
