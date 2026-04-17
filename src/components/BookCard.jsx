import { motion } from 'framer-motion';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../hooks/useCart';

export default function BookCard({ book, onClick, size = 'normal' }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      className={`book-card ${size === 'large' ? 'book-card-lg' : ''}`}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      layout
    >
      <div className="bc-img-wrap" onClick={() => onClick?.(book)}>
        <img src={book.img} alt={book.title} loading="lazy" />
        <div className="bc-overlay">
          <button className="bc-detail-btn">
            <Eye size={14} /> Details
          </button>
        </div>
        {book.tag && <span className="bc-tag">{book.tag}</span>}
      </div>

      <div className="bc-info">
        <p className="bc-title">{book.title}</p>
        <div className="bc-row">
          <span className="bc-rating"><Star size={11} fill="#ffd60a" color="#ffd60a" /> {book.rating}</span>
          <span className="bc-price">₹{book.price}</span>
        </div>
        <button
          className="bc-cart-btn"
          onClick={(e) => { e.stopPropagation(); addToCart(book); }}
        >
          <ShoppingCart size={13} /> Add
        </button>
      </div>
    </motion.div>
  );
}
