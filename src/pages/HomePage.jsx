import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, BookOpen, Newspaper } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import BookCard from '../components/BookCard';
import BookModal from '../components/BookModal';
import NewsModal from '../components/NewsModal';
import { MANGA, NEWS, getTrending, normaliseBook } from '../data/db';

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

function SectionHeader({ icon: Icon, title, to, label = 'View All' }) {
  const nav = useNavigate();
  return (
    <div className="section-hdr">
      <div className="section-hdr-left">
        <Icon size={20} className="section-ico" />
        <h2 className="section-title">{title}</h2>
      </div>
      {to && (
        <button className="view-all-btn" onClick={() => nav(to)}>
          {label} <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}

export default function HomePage() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null);
  const [mangaList,    setMangaList]    = useState(MANGA.slice(0, 8));
  const [trendingList, setTrendingList] = useState(getTrending().slice(0, 6));
  const [newsList,     setNewsList]     = useState(NEWS.slice(0, 4));
  const nav = useNavigate();

  // Fetch manga from backend
  useEffect(() => {
    fetch('/api/manga?per_page=8&book_type=manga')
      .then(r => r.json())
      .then(d => { if (d.success) setMangaList((d.books || []).map(normaliseBook)); })
      .catch(() => {});
  }, []);

  // Fetch trending from backend
  useEffect(() => {
    fetch('/api/trending?type=manga&period=week')
      .then(r => r.json())
      .then(d => {
        if (d.success && d.trending?.length) {
          setTrendingList(d.trending.slice(0, 6).map((t, i) => ({
            id:     t.bookId,
            title:  t.title,
            img:    t.img,
            rating: typeof t.rating === 'string' ? parseFloat(t.rating) : t.rating,
            rank:   t.rank ?? i + 1,
            change: t.change ?? '—',
            genre:  t.genre ?? '',
            price:  t.price ?? 0,
            bookType: t.bookType ?? 'manga',
            desc:   t.description ?? '',
          })));
        }
      })
      .catch(() => {});
  }, []);

  // Fetch news from backend
  useEffect(() => {
    fetch('/api/news?page=1')
      .then(r => r.json())
      .then(d => {
        if (d.success && d.news?.length) {
          setNewsList(d.news.slice(0, 4).map(n => ({
            id:      n.id,
            cat:     n.cat ?? n.category ?? 'manga',
            tag:     n.tag ?? '',
            hot:     n.hot ?? n.is_hot ?? false,
            time:    n.time ?? '',
            author:  n.author ?? 'AEZARX',
            img:     n.img ?? n.img_url ?? '',
            title:   n.title,
            summary: n.summary ?? '',
          })));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="home-page">
      <HeroSlider
        onDetails={setSelectedBook}
        onRead={(b) => nav(`/read/${b.id}`)}
      />

      {/* Trending */}
      <motion.section
        className="home-section"
        variants={fade} initial="hidden" whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeader icon={Flame} title="Trending This Week" to="/trending" />
        <div className="scroll-row">
          {trendingList.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="trend-mini-card" onClick={() => setSelectedBook(b)}>
                <span className="tmc-rank">{i + 1}</span>
                <img src={b.img} alt={b.title} />
                <div className="tmc-info">
                  <p className="tmc-title">{b.title}</p>
                  <p className="tmc-genre">{b.genre?.toUpperCase()}</p>
                  <span className="tmc-change" data-type={b.change?.includes('+') ? 'up' : b.change === '—' ? 'flat' : b.change?.includes('NEW') ? 'new' : 'down'}>
                    {b.change}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Manga */}
      <motion.section
        className="home-section"
        variants={fade} initial="hidden" whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <SectionHeader icon={BookOpen} title="Popular Manga" to="/manga" />
        <div className="card-scroll-row">
          {mangaList.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <BookCard book={b} onClick={setSelectedBook} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* News */}
      <motion.section
        className="home-section"
        variants={fade} initial="hidden" whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <SectionHeader icon={Newspaper} title="Latest News" to="/news" />
        <div className="news-preview-grid">
          {newsList[0] && (
            <div className="news-feat-card" onClick={() => setSelectedNews(newsList[0])}>
              <img src={newsList[0].img} alt="" className="nfc-bg" />
              <div className="nfc-overlay" />
              <div className="nfc-content">
                {newsList[0].hot && <span className="nfc-hot">🔥 HOT</span>}
                <span className="nfc-cat" data-cat={newsList[0].cat}>{newsList[0].cat?.toUpperCase()}</span>
                <h3 className="nfc-title">{newsList[0].title}</h3>
                <p className="nfc-meta">{newsList[0].author} · {newsList[0].time}</p>
              </div>
            </div>
          )}
          <div className="news-side-cards">
            {newsList.slice(1).map(n => (
              <div key={n.id} className="news-side-card" onClick={() => setSelectedNews(n)}>
                <img src={n.img} alt="" />
                <div className="nsc-body">
                  <span className="nsc-cat" data-cat={n.cat}>{n.cat?.toUpperCase()}</span>
                  <p className="nsc-title">{n.title}</p>
                  <small>{n.author} · {n.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {selectedBook && (
        <BookModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onRead={(b) => { setSelectedBook(null); nav(`/read/${b.id}`); }}
        />
      )}
      {selectedNews && <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />}
    </div>
  );
}
