import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, BookOpen } from 'lucide-react';
import { getHeroSlides } from '../data/db';

const slides = getHeroSlides();

export default function HeroSlider({ onDetails, onRead }) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((next) => {
    setDir(next > idx ? 1 : -1);
    setIdx(next);
  }, [idx]);

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setIdx(i => (i + 1) % slides.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const book = slides[idx];

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <div className="hero-slider">
      {/* BG */}
      <AnimatePresence>
        <motion.img
          key={`bg-${idx}`}
          src={book.img}
          alt=""
          className="hero-bg"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.03, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        />
      </AnimatePresence>
      <div className="hero-gradient" />

      {/* Content */}
      <AnimatePresence custom={dir} mode="wait">
        <motion.div
          key={`content-${idx}`}
          className="hero-content"
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="hero-tag">{book.tag}</span>
          <h1 className="hero-title">{book.title}</h1>
          <p className="hero-desc">{book.desc.substring(0, 130)}...</p>
          <div className="hero-meta">
            <span className="hero-rating">★ {book.rating}</span>
            <span className="hero-price">₹{book.price}</span>
            <span className="hero-genre">{book.genre?.toUpperCase()}</span>
          </div>
          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => onDetails?.(book)}>
              <Play size={15} fill="white" /> Details
            </button>
            <button className="hero-btn-secondary" onClick={() => onRead?.(book)}>
              <BookOpen size={15} /> Read
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Poster */}
      <AnimatePresence>
        <motion.img
          key={`poster-${idx}`}
          src={book.img}
          alt={book.title}
          className="hero-poster"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.55 }}
        />
      </AnimatePresence>
   
     

      {/* Hero Controls Container - This groups them together */}
         <div className="hero-controls">
       {/* Left Arrow */}
         <button 
            className="hero-arrow hero-arrow-l" 
             onClick={() => go((idx - 1 + slides.length) % slides.length)}
        >
       <ChevronLeft size={22} />
      </button>

        {/* Right Arrow */}
            <button 
               className="hero-arrow hero-arrow-r" 
               onClick={() => go((idx + 1) % slides.length)}
            >
         <ChevronRight size={22} />
        </button>
     </div>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button key={i} className={`hero-dot ${i === idx ? 'active' : ''}`} onClick={() => go(i)} />
        ))}
      </div>

      {/* Progress bar */}
      <div className="hero-progress">
        <motion.div
          className="hero-progress-fill"
          key={idx}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 5.5, ease: 'linear' }}
        />
      </div>
    </div>
  );
}
