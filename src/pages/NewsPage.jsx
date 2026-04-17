import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NewsModal from '../components/NewsModal';
import { NEWS } from '../data/db';

const CATS = ['all', 'manga', 'anime', 'books'];
const catColor = { manga: '#a78bfa', anime: '#38bdf8', books: '#4ade80' };

function formatTime(ts) {
  if (!ts) return '';
  try {
    const d = new Date(ts);
    const diff = (Date.now() - d) / 1000;
    if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  } catch { return ''; }
}

export default function NewsPage() {
  const [cat, setCat]         = useState('all');
  const [selected, setSelected] = useState(null);
  const [news, setNews]       = useState(NEWS);   // start with static
  const [loading, setLoading] = useState(true);

  // Fetch from backend
  useEffect(() => {
    const params = new URLSearchParams({ page: '1' });
    if (cat !== 'all') params.set('category', cat === 'books' ? 'books' : cat);

    fetch(`/api/news?${params}`)
      .then(r => r.json())
      .then(data => {
        if (data.success && data.news?.length) {
          // Normalise backend shape to frontend shape
          const items = data.news.map(n => ({
            id:      n.id,
            cat:     n.cat ?? n.category ?? 'manga',
            tag:     n.tag ?? '',
            hot:     n.hot ?? n.is_hot ?? false,
            time:    n.time ? formatTime(n.time) : (n.created_at ? formatTime(n.created_at) : ''),
            author:  n.author ?? 'AEZARX',
            img:     n.img ?? n.img_url ?? '',
            title:   n.title,
            summary: n.summary ?? '',
          }));
          setNews(items);
        } else {
          // fallback to static
          setNews(cat === 'all' ? NEWS : NEWS.filter(n => n.cat === cat));
        }
      })
      .catch(() => setNews(cat === 'all' ? NEWS : NEWS.filter(n => n.cat === cat)))
      .finally(() => setLoading(false));
  }, [cat]);

  const featured = news[0];
  const rest     = news.slice(1);

  return (
    <div className="inner-page">
      <div className="page-header">
        <h1 className="page-title">📰 Manga &amp; Book News</h1>
        <p className="page-sub">Latest updates from the manga and publishing world</p>
      </div>

      <div className="filter-bar">
        <div className="genre-tabs">
          {CATS.map(c => (
            <button key={c} className={`genre-tab ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="reader-loading" style={{ paddingTop: 60 }}>
          <motion.div className="reader-spinner" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
          <p>Loading news…</p>
        </div>
      ) : featured ? (
        <>
          <motion.div
            className="news-hero-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelected(featured)}
            key={featured.id}
          >
            <img className="nhc-bg" src={featured.img} alt="" />
            <div className="nhc-overlay" />
            <div className="nhc-content">
              <div className="nhc-tags">
                <span className="nhc-cat" style={{ color: catColor[featured.cat], background: catColor[featured.cat] + '22' }}>
                  {featured.cat.toUpperCase()}
                </span>
                {featured.hot && <span className="nhc-hot">🔥 HOT</span>}
                <span className="nhc-tag-pill">{featured.tag}</span>
              </div>
              <h2 className="nhc-title">{featured.title}</h2>
              <p className="nhc-meta">{featured.author} · {featured.time}</p>
              <p className="nhc-summary">{featured.summary}</p>
            </div>
          </motion.div>

          <div className="news-grid">
            {rest.map((n, i) => (
              <motion.div
                key={n.id}
                className="news-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(n)}
              >
                <img src={n.img} alt="" className="nc-img" />
                <div className="nc-body">
                  <div className="nc-tags">
                    <span className="nc-cat" style={{ color: catColor[n.cat] }}>{n.cat.toUpperCase()}</span>
                    {n.hot && <span className="nc-hot">🔥</span>}
                  </div>
                  <p className="nc-title">{n.title}</p>
                  <p className="nc-meta">{n.author} · {n.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state"><p>No news found.</p></div>
      )}

      {selected && <NewsModal news={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
