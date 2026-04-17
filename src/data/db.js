// ─────────────────────────────────────────────────────────────
// AEZARX — Static data with REAL backend UUIDs
// UUIDs confirmed from: curl http://localhost:4000/api/manga
// ─────────────────────────────────────────────────────────────

// Normalise a book from backend API response to frontend shape
export function normaliseBook(b) {
  return {
    id:       b.id,
    title:    b.title,
    author:   b.author   ?? '',
    img:      b.img      ?? b.imgUrl ?? b.img_url ?? '',
    rating:   typeof b.rating === 'string' ? parseFloat(b.rating) : (b.rating ?? 0),
    price:    b.price    ?? 0,
    genre:    b.genre    ?? '',
    tag:      b.tag      ?? '',
    desc:     b.description ?? b.desc ?? '',
    bookType: b.bookType ?? b.book_type ?? 'manga',
    stock:    b.stock    ?? 0,
  };
}

// Real UUIDs from your seeded database (confirmed via curl tests)
export const DB_IDS = {
  DragonBall:    '0b0c99ca-f77e-4b60-885e-97105d6d2a20',
  Naruto:        '3006d48a-a450-4994-afdd-647c7986adc4',
  OnePiece:      'c0987fde-1e47-4060-a03e-716f8af9dd2d',
  Bleach:        '3acc578d-394a-479d-8aa5-612491b2e258',
  DemonSlayer:   '9511a706-ede1-4fa3-b69a-f972801177fd',
  JujutsuKaisen: 'c250d2a9-d559-461b-8890-740c8b2c4c01',
  SoloLevelling: '74ac869d-dec5-4417-b89f-8d2fb9fcdb49',
  VinlandSaga:   '3b1db23d-3fde-472a-b768-27a6b035fcc9',
  Berserk:       '668ebe0d-d7c1-48ee-9d57-9cd86e3e403e',
  BlueLock:      '4a39332e-80b3-48f6-9845-bc1c74fd36b3',
  AttackOnTitan: '8bbf0f1c-9f0d-4f1c-8e2e-69b6d1c307b0',
  ChainsawMan:   'b3183c96-1aba-49d6-8290-e0a5baba61d1',
  DeathNote:     'b09f236a-6ccf-4a3d-b619-44dfb3bdd3ff',
  AtomicHabits:  '0c79a06f-5c3d-4a5e-b79d-a808fd604de1',
  DeepWork:      '0e8b60c1-1b5b-4892-8f62-994feb13b61a',
  SubtleArt:     '4e6d6937-d02a-4eac-bae5-6f9f9b0f4260',
  LawsOfPower:   '212dcab8-d2da-405e-801c-01e9a71de721',
  RichDad:       'a065b340-6f49-45a5-9d03-82c3e06a14fd',
};

export const MANGA = [
  { id: DB_IDS.DragonBall,    title: 'Dragon Ball',      img: '/images/DB.jpg',            rating: 4.8, price: 299, genre: 'shonen',  tag: 'Classic',     bookType: 'manga', desc: "Follow Goku from a young Saiyan warrior to the universe's greatest fighter. Dragon Ball defined an entire generation of manga with its explosive battles, heartfelt friendships, and legendary power-ups." },
  { id: DB_IDS.Naruto,        title: 'Naruto',           img: '/images/Naruto.jpg',        rating: 4.6, price: 399, genre: 'shonen',  tag: 'Legend',      bookType: 'manga', desc: "A tale of a young ninja outcast who dreams of becoming Hokage. Naruto's journey is one of relentless determination, friendship, and self-discovery." },
  { id: DB_IDS.OnePiece,      title: 'One Piece',        img: '/images/OnePiece.jpg',      rating: 4.9, price: 399, genre: 'shonen',  tag: '🔥 Hot',      bookType: 'manga', desc: "Monkey D. Luffy sets sail to become King of the Pirates. With the world's largest manga chapter count and an unmatched world-building scale, One Piece is the greatest adventure ever told." },
  { id: DB_IDS.Bleach,        title: 'Bleach',           img: '/images/Bleach.jpg',        rating: 4.7, price: 249, genre: 'shonen',  tag: 'Popular',     bookType: 'manga', desc: 'Ichigo Kurosaki becomes a Soul Reaper to protect his family. With stunning sword designs and iconic battles, Bleach is a stylistic powerhouse of the Shonen Big Three.' },
  { id: DB_IDS.DemonSlayer,   title: 'Demon Slayer',     img: '/images/DS.jpg',            rating: 4.8, price: 399, genre: 'shonen',  tag: 'Trending',    bookType: 'manga', desc: "Tanjiro Kamado's journey to avenge his family and cure his demon sister. Known for its breathtaking art, emotional depth, and explosive breathing techniques." },
  { id: DB_IDS.JujutsuKaisen, title: 'Jujutsu Kaisen',  img: '/images/JJK.jpg',           rating: 4.5, price: 199, genre: 'shonen',  tag: 'New',         bookType: 'manga', desc: 'Yuji Itadori swallows a cursed finger and becomes host to the most powerful curse in history. Dark, stylish, and brutally emotional.' },
  { id: DB_IDS.SoloLevelling, title: 'Solo Levelling',  img: '/images/Sololevelling.jpg', rating: 4.6, price: 299, genre: 'manhwa',  tag: 'Manhwa',      bookType: 'manga', desc: "The weakest hunter awakens a unique power to level up infinitely. Korea's most beloved manhwa is a stunning power fantasy with gorgeous full-color art." },
  { id: DB_IDS.VinlandSaga,   title: 'Vinland Saga',    img: '/images/VS.jpg',            rating: 4.9, price: 349, genre: 'seinen',  tag: 'Masterpiece', bookType: 'manga', desc: "Viking warrior Thorfinn seeks revenge, then redemption. Makoto Yukimura's epic is one of manga's deepest works — a meditation on war, revenge, and the meaning of true strength." },
  { id: DB_IDS.Berserk,       title: 'Berserk',         img: '/images/Berserk.jpg',       rating: 4.6, price: 249, genre: 'seinen',  tag: 'Dark',        bookType: 'manga', desc: 'Guts, a lone swordsman, carries a mountain of trauma and a sword bigger than most men. Berserk is the darkest, most detailed manga ever created.' },
  { id: DB_IDS.BlueLock,      title: 'Blue Lock',       img: '/images/Blue Lock.jpg',     rating: 4.7, price: 199, genre: 'shonen',  tag: 'Sports',      bookType: 'manga', desc: "300 strikers compete in a radical program to forge Japan's ultimate ego-driven forward. Blue Lock reinvents sports manga with psychological warfare." },
  { id: DB_IDS.AttackOnTitan, title: 'Attack on Titan', img: '/images/AOT.jpg',           rating: 4.8, price: 299, genre: 'seinen',  tag: 'Epic',        bookType: 'manga', desc: "Humanity's last survivors battle man-eating giants behind massive walls. AOT is a geopolitical thriller disguised as monster-action." },
  { id: DB_IDS.ChainsawMan,   title: 'Chainsaw Man',   img: '/images/Chainsawman.jpg',   rating: 4.5, price: 399, genre: 'seinen',  tag: 'Weird',       bookType: 'manga', desc: "Denji merges with his pet devil and becomes Chainsaw Man. Fujimoto's wild, genre-bending work is unpredictable chaos with genuine emotional gut-punches." },
  { id: DB_IDS.DeathNote,     title: 'Death Note',     img: '/images/DN.jpg',            rating: 4.4, price: 249, genre: 'seinen',  tag: 'Thriller',    bookType: 'manga', desc: 'Light Yagami finds a notebook that kills anyone whose name is written in it. A chess match of intellect and morality.' },
  // Frontend-only (not in DB seed)
  { id: 'local-spy',   title: 'Spy x Family',    img: '/images/Family.jpg',  rating: 4.6, price: 249, genre: 'shonen', tag: 'Comedy',      bookType: 'manga', desc: 'A spy, an assassin, and a telepath form a fake family and accidentally become a real one.' },
  { id: 'local-haikyu',title: 'Haikyuu',         img: '/images/haikyu.jpg',  rating: 4.5, price: 399, genre: 'shonen', tag: 'Sports',      bookType: 'manga', desc: 'Short-statured Hinata refuses to let his height stop him from becoming a volleyball ace.' },
  { id: 'local-hxh',   title: 'Hunter x Hunter', img: '/images/Hunter.jpg',  rating: 4.8, price: 199, genre: 'shonen', tag: 'Classic',     bookType: 'manga', desc: 'Gon Freecs sets out to find his Hunter father.' },
  { id: 'local-mha',   title: 'My Hero Academia',img: '/images/MHA.jpg',     rating: 4.3, price: 199, genre: 'shonen', tag: 'Superheroes', bookType: 'manga', desc: 'In a world where most people have superpowers, Izuku Midoriya is born without one.' },
  { id: 'local-tr',    title: 'Tokyo Revengers', img: '/images/TR.jpg',      rating: 4.9, price: 299, genre: 'shonen', tag: 'Time Travel', bookType: 'manga', desc: 'Takemichi travels back in time to save his girlfriend from a violent gang.' },
  { id: 'local-look',  title: 'Lookism',         img: '/images/Lookism.jpg', rating: 5.0, price: 299, genre: 'manhwa', tag: '⭐ Top',       bookType: 'manga', desc: 'A bullied teen wakes up in a handsome body and navigates two lives.' },
];

export const BOOKS = [
  { id: DB_IDS.AtomicHabits, title: 'Atomic Habits',       img: '/images/ATOMIC-HABITS.jpg', rating: 4.9, price: 349, genre: 'habit',       tag: 'Bestseller', bookType: 'book', desc: "James Clear's definitive guide to building good habits." },
  { id: DB_IDS.DeepWork,     title: 'Deep Work',           img: '/images/DeepWork.jpg',      rating: 4.7, price: 299, genre: 'productivity', tag: 'Focus',      bookType: 'book', desc: 'The ability to focus without distraction is the superpower of the 21st century.' },
  { id: DB_IDS.SubtleArt,   title: 'The Subtle Art',      img: '/images/SubtleArt.jpg',     rating: 4.6, price: 249, genre: 'mindset',      tag: 'Mindset',    bookType: 'book', desc: "Mark Manson's counterintuitive approach to living a good life." },
  { id: DB_IDS.LawsOfPower, title: '48 Laws of Power',    img: '/images/Power.jpg',         rating: 4.8, price: 399, genre: 'psychology',   tag: 'Strategy',   bookType: 'book', desc: "Robert Greene's masterwork on the nature of power." },
  { id: DB_IDS.RichDad,     title: 'Rich Dad Poor Dad',   img: '/images/Rich.jpg',          rating: 4.6, price: 249, genre: 'finance',      tag: 'Finance',    bookType: 'book', desc: "Kiyosaki's classic contrast between a rich mindset and a poor mindset." },
  { id: 'local-ikigai', title: 'Ikigai',              img: '/images/Ikigai.jpg', rating: 4.5, price: 199, genre: 'philosophy', tag: 'Philosophy', bookType: 'book', desc: 'The Japanese secret to a long and happy life.' },
  { id: 'local-money',  title: 'Psychology of Money', img: '/images/Money.jpg',  rating: 4.8, price: 299, genre: 'finance',    tag: 'Finance',    bookType: 'book', desc: "Morgan Housel's timeless lessons on wealth, greed, and happiness." },
  { id: 'local-hurt',   title: 'The Hurt',            img: '/images/Hurt.jpg',   rating: 4.3, price: 199, genre: 'mindset',    tag: 'Resilience', bookType: 'book', desc: 'A raw guide through pain, growth, and transformation.' },
];

export const NEWS = [
  { id: 1, cat: 'manga',  tag: 'Chapter Release',    hot: true,  time: '2h ago',  author: 'MangaDesk',   img: '/images/OnePiece.jpg',      title: 'One Piece Chapter 1120: The Final War Begins',             summary: "Eiichiro Oda's mega-series reaches its most explosive chapter yet." },
  { id: 2, cat: 'anime',  tag: 'Anime Announcement', hot: true,  time: '5h ago',  author: 'AniNews',     img: '/images/Berserk.jpg',       title: 'Berserk: New Studio Confirmed for 2026 Adaptation',        summary: 'After years of waiting, Berserk fans finally get a proper TV adaptation.' },
  { id: 3, cat: 'manga',  tag: 'Sales Record',       hot: false, time: '1d ago',  author: 'BookBeat',    img: '/images/Sololevelling.jpg', title: 'Solo Levelling Breaks 10 Million Copies in India',         summary: 'The manhwa phenomenon continues to shatter records globally.' },
  { id: 4, cat: 'books',  tag: 'Author Interview',   hot: false, time: '1d ago',  author: 'ReadDaily',   img: '/images/ATOMIC-HABITS.jpg', title: 'James Clear on Atomic Habits 2.0 Coming 2027',             summary: 'Clear hints at a follow-up to his 20-million-copy bestseller.' },
  { id: 5, cat: 'anime',  tag: 'Season Finale',      hot: false, time: '2d ago',  author: 'StreamWatch', img: '/images/Chainsawman.jpg',   title: 'Chainsaw Man Season 2 Finale Breaks Crunchyroll Records',  summary: 'The blood-soaked finale pulled in 4.2 million concurrent viewers.' },
  { id: 6, cat: 'manga',  tag: 'New Series',         hot: false, time: '3d ago',  author: 'MangaDesk',   img: '/images/Blue Lock.jpg',     title: 'Blue Lock Creator Reveals Brand New Sports Manga',         summary: "Hot off Blue Lock's global success, Kaneshiro's next project is a basketball manga." },
  { id: 7, cat: 'books',  tag: 'Bestseller List',    hot: false, time: '4d ago',  author: 'BookBeat',    img: '/images/Money.jpg',         title: 'Psychology of Money Re-enters Top 5 After Viral Moment',   summary: 'A 90-second clip sent the 2020 masterpiece back to every bestseller chart.' },
  { id: 8, cat: 'anime',  tag: 'Movie',              hot: false, time: '5d ago',  author: 'AniNews',     img: '/images/AOT.jpg',           title: 'Attack on Titan: The Epilogue — Theatrical Film Greenlit', summary: 'WIT Studio and MAPPA join forces for a standalone film set after the manga.' },
];

export const HERO_IDS = [
  DB_IDS.OnePiece,
  DB_IDS.AttackOnTitan,
  DB_IDS.VinlandSaga,
  DB_IDS.Naruto,
  DB_IDS.DemonSlayer,
];

export const TRENDING_IDS = [
  { id: DB_IDS.OnePiece,      rank: 1, change: '★ NEW' },
  { id: DB_IDS.VinlandSaga,   rank: 2, change: '+2'    },
  { id: DB_IDS.Naruto,        rank: 3, change: '+1'    },
  { id: DB_IDS.AttackOnTitan, rank: 4, change: '—'     },
  { id: DB_IDS.SoloLevelling, rank: 5, change: '+3'    },
  { id: DB_IDS.DemonSlayer,   rank: 6, change: '-1'    },
  { id: DB_IDS.AtomicHabits,  rank: 7, change: '★ NEW' },
  { id: DB_IDS.LawsOfPower,   rank: 8, change: '+1'    },
];

const ALL = [...MANGA, ...BOOKS];

export const getById       = (id) => ALL.find(b => b.id === id);
export const getHeroSlides = ()   => HERO_IDS.map(id => getById(id)).filter(Boolean);
export const getTrending   = ()   => TRENDING_IDS.map(t => {
  const book = getById(t.id);
  return book ? { ...book, rank: t.rank, change: t.change } : null;
}).filter(Boolean);
