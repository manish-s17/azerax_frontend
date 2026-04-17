import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import BookCard from '../components/BookCard';
import BookModal from '../components/BookModal';
import { normaliseBook } from '../data/db';

const GENRES = ['all', 'shonen', 'seinen', 'manhwa', 'book'];

export default function MangaPage() {
  const [searchParams] = useSearchParams();
  const nav = useNavigate();
  const [genre, setGenre]     = useState('all');
  const [query, setQuery]     = useState(searchParams.get('q') || '');
  const [books, setBooks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setQuery(q);
  }, [searchParams]);

  // Fetch from real backend
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ per_page: '100' });
    if (genre !== 'all') {
      if (genre === 'book') params.set('book_type', 'book');
      else params.set('genre', genre);
    }
    if (query) params.set('search', query);

    fetch(`/api/manga?${params}`)
      .then(r => r.json())
      .then(data => {
        if (data.success) setBooks((data.books || []).map(normaliseBook));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [genre, query]);

  return (
    <div className="inner-page">
      <div className="page-header">
        <h1 className="page-title">⚡ Manga Collection</h1>
        <p className="page-sub">{loading ? 'Loading…' : `${books.length} titles found`}</p>
      </div>

      <div className="filter-bar">
        <div className="genre-tabs">
          {GENRES.map(g => (
            <button
              key={g}
              className={`genre-tab ${genre === g ? 'active' : ''}`}
              onClick={() => setGenre(g)}
            >
              {g === 'all' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="filter-search"
          placeholder="Search title or author…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="reader-loading" style={{ paddingTop: 60 }}>
          <motion.div className="reader-spinner" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
          <p>Loading from backend…</p>
        </div>
      ) : (
        <motion.div className="manga-grid" layout>
          <AnimatePresence>
            {books.map((b, i) => (
              <motion.div
                key={b.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ delay: i * 0.02, duration: 0.3 }}
              >
                <BookCard book={b} onClick={setSelected} size="large" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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
