import { motion } from 'framer-motion';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();
  const nav = useNavigate();

  return (
    <div className="inner-page">
      <div className="page-header">
        <h1 className="page-title">🛒 Your Cart</h1>
        <p className="page-sub">{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={52} opacity={0.3} />
          <p>Your cart is empty</p>
          <button className="genre-tab active" onClick={() => nav('/manga')}>Browse Manga</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {cart.map((item, i) => (
              <motion.div
                key={i}
                className="cart-row"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                layout
              >
                <img src={item.img} alt={item.title} className="cart-row-img" />
                <div className="cart-row-info">
                  <p className="cart-row-title">{item.title}</p>
                  <p className="cart-row-price">₹{item.price}</p>
                </div>
                <button className="cart-remove-btn" onClick={() => removeFromCart(i)}>
                  <Trash2 size={15} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="cart-summary glass">
            <h3>Order Summary</h3>
            <div className="cart-sum-row"><span>Items ({cart.length})</span><span>₹{total}</span></div>
            <div className="cart-sum-row"><span>Shipping</span><span className="free-tag">FREE</span></div>
            <div className="cart-divider" />
            <div className="cart-sum-total"><span>Total</span><span>₹{total}</span></div>
            <button className="checkout-cta">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
