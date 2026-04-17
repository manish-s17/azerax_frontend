import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BookModal from '../components/BookModal';
import { useNavigate } from 'react-router-dom';
import { getTrending, normaliseBook } from '../data/db';

export default function TrendingPage() {
  const [filter, setFilter]   = useState('all');
  const [selected, setSelected] = useState(null);
  const [apiItems, setApiItems] = useState([]);
  const [loading, setLoading]   = useState(true);
  const nav = useNavigate();

  // Fetch real trending from backend
  useEffect(() => {
    fetch('/api/trending?type=manga&period=week')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.trending?.length) {
          // Backend trending shape: { bookId, title, img, rating, rank, change }
          const items = data.trending.map((t, i) => ({
            id:     t.bookId,
            title:  t.title,
            img:    t.img,
            rating: typeof t.rating === 'string' ? parseFloat(t.rating) : t.rating,
            rank:   t.rank ?? i + 1,
            change: t.change ?? '—',
            price:  t.price ?? 0,
            genre:  t.genre ?? '',
            tag:    t.tag ?? '',
            desc:   t.description ?? t.desc ?? '',
            bookType: t.bookType ?? 'manga',
          }));
          setApiItems(items);
        } else {
          // Fall back to static data
          setApiItems(getTrending());
        }
      })
      .catch(() => setApiItems(getTrending()))
      .finally(() => setLoading(false));
  }, []);

  const items = filter === 'all'   ? apiItems
    : filter === 'manga' ? apiItems.filter(b => b.bookType !== 'book')
    : apiItems.filter(b => b.bookType === 'book');

  const top  = items[0];
  const rest = items.slice(1);

  return (
    <div className="inner-page">
      <div className="page-header">
        <h1 className="page-title">🔥 Trending This Week</h1>
        <p className="page-sub">Most read &amp; purchased titles right now</p>
      </div>

      <div className="filter-bar">
        <div className="genre-tabs">
          {['all', 'manga', 'books'].map(f => (
            <button key={f} className={`genre-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="reader-loading" style={{ paddingTop: 60 }}>
          <motion.div className="reader-spinner" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
          <p>Loading trending…</p>
        </div>
      ) : top ? (
        <div className="trending-layout">
          {/* Featured #1 */}
          <motion.div
            className="trend-featured"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelected(top)}
          >
            <img className="tf-bg-img" src={top.img} alt="" />
            <div className="tf-overlay" />
            <div className="tf-badge-pill">🏆 #1 This Week</div>
            <div className="tf-content">
              <div className="tf-rank-lbl">RANK 1</div>
              <h2 className="tf-h2">{top.title}</h2>
              <div className="tf-meta-row">
                <span className="tf-star">★ {top.rating}</span>
                {top.price > 0 && <span className="tf-price-lbl">₹{top.price}</span>}
                {top.genre && <span className="tf-genre-pill">{top.genre.toUpperCase()}</span>}
              </div>
              {top.desc && <p className="tf-desc-text">{top.desc.substring(0, 110)}…</p>}
              <button className="tf-cta">View Details →</button>
            </div>
            <img className="tf-poster-img" src={top.img} alt={top.title} />
          </motion.div>

          {/* Ranked list */}
          <div className="trend-list">
            {rest.map((b, i) => (
              <motion.div
                key={b.id}
                className="trend-row"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setSelected(b)}
              >
                <span className={`tr-rank ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}`}>
                  #{b.rank}
                </span>
                <img className="tr-img" src={b.img} alt={b.title} />
                <div className="tr-info">
                  <p className="tr-title">{b.title}</p>
                  {b.genre && <p className="tr-genre">{b.genre.toUpperCase()}</p>}
                  <div className="tr-bottom">
                    <span className="tr-rating">★ {b.rating}</span>
                    {b.price > 0 && <span className="tr-price">₹{b.price}</span>}
                  </div>
                </div>
                <span className={`tr-change ${b.change?.includes('+') ? 'up' : b.change === '—' ? 'flat' : b.change?.includes('NEW') ? 'new' : 'down'}`}>
                  {b.change}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state"><p>No trending data found.</p></div>
      )}

      {selected && (
        <BookModal
          book={selected}
          onClose={() => setSelected(null)}
          onRead={(b) => { setSelected(null); nav(`/read/${b.id}`); }}
        />
      )}
    </div>
  );
}
