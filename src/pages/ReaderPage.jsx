import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, RefreshCw, BookOpen, List } from 'lucide-react';
import { apiGetChapter, apiGetChapterList, apiSaveProgress } from '../services/api';
import { getById } from '../data/db';
import { useAuth } from '../context/AuthContext';

/* ── Manga image with skeleton + error fallback ─────────────── */
function MangaImage({ src, alt }) {
  const [phase, setPhase] = useState('loading'); // loading | loaded | error
  const BASE = import.meta.env.VITE_API_URL || '';
  const fullSrc = src?.startsWith('http') ? src : `${BASE}${src}`;

  return (
    <div className="reader-img-wrap">
      {phase === 'loading' && (
        <div className="reader-img-skeleton">
          <motion.div
            className="skeleton-shimmer"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.3, ease: 'linear' }}
          />
        </div>
      )}
      {phase === 'error' && (
        <div className="reader-img-error">
          <BookOpen size={34} opacity={0.3} />
          <p>Image not found</p>
          <small>{fullSrc}</small>
        </div>
      )}
      <img
        src={fullSrc}
        alt={alt}
        className="reader-manga-img"
        style={{ opacity: phase === 'loaded' ? 1 : 0, transition: 'opacity 0.2s' }}
        onLoad={() => setPhase('loaded')}
        onError={() => setPhase('error')}
      />
    </div>
  );
}

export default function ReaderPage() {
  const { bookId } = useParams();
  const nav        = useNavigate();
  const { token }  = useAuth();

  // Local metadata fallback (from the static db.js) while backend loads
  const localBook = getById(Number(bookId));

  const [chapter,        setChapter]        = useState(1);
  const [chapterList,    setChapterList]    = useState([]);
  const [pageIdx,        setPageIdx]        = useState(0);
  const [readerData,     setReaderData]     = useState(null);
  const [status,         setStatus]         = useState('loading');
  const [errorMsg,       setErrorMsg]       = useState('');
  const [showChList,     setShowChList]     = useState(false);
  const progressTimer = useRef(null);

  /* Load chapter list once */
  useEffect(() => {
    apiGetChapterList(bookId)
      .then(d => setChapterList(d.chapters || []))
      .catch(() => {});
  }, [bookId]);

  /* Fetch chapter pages from backend (/api/manga/:id/chapter/:n) */
  const fetchChapter = useCallback(async (ch) => {
    setStatus('loading');
    setReaderData(null);
    setPageIdx(0);
    try {
      const data = await apiGetChapter(bookId, ch);
      if (!data.success) throw new Error(data.error || 'Unknown error');
      setReaderData(data);
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.message || 'Backend unreachable');
      setStatus('error');
    }
  }, [bookId]);

  useEffect(() => { fetchChapter(chapter); }, [chapter, fetchChapter]);

  /* Save progress (debounced, only when logged in) */
  useEffect(() => {
    if (status !== 'success' || !token) return;
    clearTimeout(progressTimer.current);
    progressTimer.current = setTimeout(() => {
      apiSaveProgress(bookId, chapter, pageIdx + 1).catch(() => {});
    }, 1500);
    return () => clearTimeout(progressTimer.current);
  }, [pageIdx, chapter, status, bookId, token]);

  /* Keyboard nav */
  const changePage = useCallback((dir) => {
    if (!readerData) return;
    setPageIdx(i => Math.max(0, Math.min(readerData.totalPages - 1, i + dir)));
  }, [readerData]);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changePage(1);
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   changePage(-1);
      if (e.key === 'Escape') nav(-1);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [changePage, nav]);

  const goChapter = (ch) => { setChapter(ch); setShowChList(false); };

  const totalPages   = readerData?.totalPages ?? 0;
  const currentPage  = readerData?.pages?.[pageIdx];
  const bookTitle    = readerData?.bookTitle || localBook?.title || 'Reader';
  const maxChapter   = chapterList.length > 0 ? Math.max(...chapterList) : Infinity;

  return (
    <div className="reader-fullpage" onClick={() => setShowChList(false)}>

      {/* Header */}
      <div className="reader-hdr">
        <button className="reader-back-btn" onClick={() => nav(-1)}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className="reader-hdr-center">
          <h2 className="reader-hdr-title">{bookTitle}</h2>
          <span className="reader-hdr-sub">Chapter {chapter}</span>
        </div>

        <div className="reader-ch-controls">
          <button className="reader-ch-btn" onClick={() => setChapter(c => Math.max(1, c - 1))} disabled={chapter <= 1}>
            <ChevronLeft size={16} />
          </button>

          <div style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
            <button className="reader-ch-label" onClick={() => setShowChList(v => !v)}>
              <List size={13} /> Ch {chapter}
            </button>
            <AnimatePresence>
              {showChList && chapterList.length > 0 && (
                <motion.div
                  className="chapter-dropdown"
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.13 }}
                >
                  {chapterList.map(n => (
                    <button
                      key={n}
                      className={`chapter-dropdown-item ${n === chapter ? 'active' : ''}`}
                      onClick={() => goChapter(n)}
                    >
                      Chapter {n}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button className="reader-ch-btn" onClick={() => setChapter(c => c + 1)} disabled={chapter >= maxChapter}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      {status === 'success' && totalPages > 0 && (
        <div className="reader-progress-bar">
          <div className="reader-progress-fill" style={{ width: `${((pageIdx + 1) / totalPages) * 100}%` }} />
        </div>
      )}

      {/* Body */}
      <div className="reader-body">

        {status === 'loading' && (
          <div className="reader-loading">
            <motion.div className="reader-spinner" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
            <p>Loading chapter {chapter}…</p>
          </div>
        )}

        {status === 'error' && (
          <motion.div className="reader-error" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <BookOpen size={40} opacity={0.35} />
            <h3>Chapter unavailable</h3>
            <p className="err-msg">{errorMsg}</p>
            <p className="err-hint">
              Make sure the backend is running and manga pages have been uploaded.<br />
              Use <code>POST /api/manga/:id/chapters</code> (admin) to register chapters,
              then copy image files into <code>/app/manga-pages/:bookId/:chapter/</code>.
            </p>
            <button className="retry-btn" onClick={() => fetchChapter(chapter)}>
              <RefreshCw size={14} /> Retry
            </button>
          </motion.div>
        )}

        {status === 'success' && readerData && currentPage && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${chapter}-${pageIdx}`}
              className="reader-page-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* URL comes from backend: /manga-pages/{bookId}/{chapter}/{filename} */}
              <MangaImage src={currentPage.url} alt={currentPage.alt} />
              <p className="reader-page-lbl">Page {pageIdx + 1} / {totalPages}</p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Footer nav */}
      {status === 'success' && (
        <div className="reader-footer">
          <button className="reader-nav-btn" onClick={() => changePage(-1)} disabled={pageIdx === 0}>
            <ChevronLeft size={18} /> Prev
          </button>

          <div className="reader-dots">
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const dotIdx = totalPages <= 7 ? i : Math.round(i * (totalPages - 1) / 6);
              return (
                <button
                  key={i}
                  className={`reader-dot ${dotIdx === pageIdx ? 'active' : ''}`}
                  onClick={() => setPageIdx(dotIdx)}
                />
              );
            })}
          </div>

          <button className="reader-nav-btn" onClick={() => changePage(1)} disabled={pageIdx >= totalPages - 1}>
            Next <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
