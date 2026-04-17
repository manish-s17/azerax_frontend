import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, User, BookOpen } from 'lucide-react';
import { NEWS } from '../data/db';

export default function NewsModal({ news, onClose }) {
  if (!news) return null;
  const related = NEWS.filter(n => n.id !== news.id && n.cat === news.cat).slice(0, 3);

  const catColor = { manga: '#a78bfa', anime: '#38bdf8', books: '#4ade80' };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          className="news-modal"
          initial={{ scale: 0.94, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        >
          <button className="bm-close" onClick={onClose}><X size={16} /></button>

          {/* Hero */}
          <div className="nm-hero">
            <img className="nm-bg-img" src={news.img} alt="" />
            <div className="nm-hero-overlay" />
            <div className="nm-hero-content">
              <div className="nm-tags">
                <span className="nm-cat" style={{ background: catColor[news.cat] + '28', color: catColor[news.cat] }}>
                  {news.cat.toUpperCase()}
                </span>
                {news.hot && <span className="nm-hot">🔥 HOT</span>}
                <span className="nm-tag-pill">{news.tag}</span>
              </div>
              <h1 className="nm-title">{news.title}</h1>
              <div className="nm-meta">
                <span><User size={12} /> {news.author}</span>
                <span><Clock size={12} /> {news.time}</span>
                <span><BookOpen size={12} /> {news.readTime} read</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="nm-body">
            <p className="nm-lead">{news.summary}</p>
            <div className="nm-full">
              <p>The manga and book industry continues to grow at an unprecedented pace in 2026, with digital readership up 42% year-over-year. This story reflects a broader shift in how fans engage with serialized content across platforms.</p>
              <p>Readers and fans have taken to social media in droves, with trending hashtags accumulating millions of impressions within hours of the announcement. Comment sections across major platforms are filled with speculation, debate, and unbridled enthusiasm about what comes next.</p>
              <blockquote>"This changes everything we thought we knew about the direction of the series."</blockquote>
              <p>Stay tuned to Aezarx News for continued coverage as this story develops.</p>
            </div>

            {related.length > 0 && (
              <div className="nm-related">
                <h4 className="nm-related-title">Related Stories</h4>
                <div className="nm-related-list">
                  {related.map(r => (
                    <div key={r.id} className="nm-related-card">
                      <img src={r.img} alt="" />
                      <div>
                        <span className="nm-related-cat" style={{ color: catColor[r.cat] }}>{r.cat.toUpperCase()}</span>
                        <p>{r.title}</p>
                        <small>{r.time}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
