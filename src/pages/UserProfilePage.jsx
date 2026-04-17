import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, Bookmark, Settings, LogOut, Edit3, X, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  apiGetLibrary, apiGetHistory, apiGetBookmarks,
  apiRemoveBookmark, apiUpdateUser, apiUploadAvatar,
} from '../services/api';

const TABS = [
  { key: 'library',   label: 'Library',   Icon: BookOpen },
  { key: 'history',   label: 'History',   Icon: Clock    },
  { key: 'bookmarks', label: 'Bookmarks', Icon: Bookmark },
  { key: 'settings',  label: 'Settings',  Icon: Settings },
];

export default function UserProfilePage() {
  const nav = useNavigate();
  const { user, setUser, setToken, logout, isLoggedIn } = useAuth();
  const [tab, setTab] = useState('library');
  const [library,   setLibrary]   = useState([]);
  const [history,   setHistory]   = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editForm, setEditForm] = useState({ username: '', bio: '' });
  const [saveMsg, setSaveMsg]   = useState('');
  const fileRef = useRef();

  useEffect(() => {
    if (!isLoggedIn) { nav('/login'); return; }
    setEditForm({ username: user?.username || '', bio: user?.bio || '' });
  }, [isLoggedIn, user, nav]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const load = async () => {
      try {
        if (tab === 'library')   { const d = await apiGetLibrary(user.id);   setLibrary(d.library || []); }
        if (tab === 'history')   { const d = await apiGetHistory(user.id);   setHistory(d.history || []); }
        if (tab === 'bookmarks') { const d = await apiGetBookmarks(user.id); setBookmarks(d.bookmarks || []); }
      } catch (_) {}
      setLoading(false);
    };
    load();
  }, [tab, user]);

  if (!isLoggedIn || !user) return null;

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const d = await apiUploadAvatar(user.id, file);
      setUser(d.user);
    } catch (_) {}
  };

  const handleSave = async () => {
    try {
      const d = await apiUpdateUser(user.id, editForm);
      setUser(d.user);
      setSaveMsg('Saved!');
    } catch (err) {
      setSaveMsg(err.message || 'Failed to save.');
    }
    setTimeout(() => setSaveMsg(''), 2500);
  };

  const handleLogout = async () => {
    await logout();
    setToken(null);
    nav('/login');
  };

  const handleRemoveBm = async (id) => {
    await apiRemoveBookmark(user.id, id).catch(() => {});
    setBookmarks(b => b.filter(x => x.id !== id));
  };

  const avatarSrc = user.avatarUrl
    || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.username || 'user')}`;

  return (
    <div className="inner-page" style={{ paddingTop: 0 }}>
      {/* ── Profile Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass"
        style={{
          padding: '28px 24px', borderRadius: 16, marginBottom: 24,
          display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap', position: 'relative',
        }}
      >
        {/* Avatar */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <img
            src={avatarSrc}
            alt="avatar"
            style={{
              width: 84, height: 84, borderRadius: '50%', objectFit: 'cover',
              border: '3px solid var(--accent)', background: 'var(--bg2)',
            }}
          />
          <button
            onClick={() => fileRef.current.click()}
            style={{
              position: 'absolute', bottom: 0, right: 0,
              width: 26, height: 26, borderRadius: '50%',
              background: 'var(--accent)', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            }}
          >
            <Edit3 size={12} />
          </button>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <h1 style={{ color: 'var(--text)', fontSize: 20, fontWeight: 700, margin: '0 0 2px' }}>
            {user.username}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 8px' }}>{user.email}</p>
          {user.bio && <p style={{ color: 'var(--text)', fontSize: 13, opacity: 0.7, margin: '0 0 12px' }}>{user.bio}</p>}

          {/* Stats */}
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { label: 'Library',   val: user.libraryCount   ?? library.length   ?? '—' },
              { label: 'Read',      val: user.chaptersRead   ?? '—' },
              { label: 'Bookmarks', val: user.bookmarkCount  ?? bookmarks.length  ?? '—' },
            ].map(({ label, val }) => (
              <div key={label}>
                <div style={{ color: 'var(--text)', fontSize: 18, fontWeight: 700 }}>{val}</div>
                <div style={{ color: 'var(--muted)', fontSize: 11 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            position: 'absolute', top: 16, right: 16,
            background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#f87171', borderRadius: 8, padding: '6px 12px',
            fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5,
          }}
        >
          <LogOut size={13} /> Sign Out
        </button>
      </motion.div>

      {/* ── Tabs ── */}
      <div style={{
        display: 'flex', gap: 4, marginBottom: 20,
        background: 'var(--glass)', borderRadius: 12, padding: 4,
        border: '1px solid var(--border)',
      }}>
        {TABS.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              padding: '9px 8px', borderRadius: 9, border: 'none', cursor: 'pointer',
              background: tab === key ? 'rgba(var(--accent-rgb), 0.2)' : 'none',
              color: tab === key ? 'var(--accent)' : 'var(--muted)',
              fontSize: 13, fontWeight: tab === key ? 600 : 400,
              transition: 'all 0.2s',
            }}
          >
            <Icon size={15} />
            <span style={{ display: window.innerWidth < 480 ? 'none' : 'inline' }}>{label}</span>
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* LIBRARY */}
          {tab === 'library' && (
            <>
              <h2 style={sectionTitle}>My Library</h2>
              {loading ? <Spinner /> : library.length === 0
                ? <Empty msg="Your library is empty. Add manga to get started!" />
                : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: 14 }}>
                    {library.map(item => (
                      <Link key={item.bookId} to={`/read/${item.bookId}`} style={{
                        textDecoration: 'none', background: 'var(--glass)',
                        border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden',
                      }}>
                        <img src={item.coverUrl || item.img} alt={item.title} style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', display: 'block', background: 'var(--bg2)' }} />
                        <div style={{ padding: '8px 10px' }}>
                          <p style={{ color: 'var(--text)', fontSize: 12, fontWeight: 600, margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</p>
                          <p style={{ color: 'var(--muted)', fontSize: 10, margin: 0 }}>Ch.{item.lastChapter ?? '—'}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )
              }
            </>
          )}

          {/* HISTORY */}
          {tab === 'history' && (
            <>
              <h2 style={sectionTitle}>Reading History</h2>
              {loading ? <Spinner /> : history.length === 0
                ? <Empty msg="No reading history yet." />
                : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {history.map(item => (
                      <Link key={item.id} to={`/read/${item.bookId}`} style={{
                        display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none',
                        background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px',
                      }}>
                        <img src={item.coverUrl || item.img} alt={item.title} style={{ width: 42, height: 56, objectFit: 'cover', borderRadius: 6, background: 'var(--bg2)', flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <p style={{ color: 'var(--text)', fontSize: 14, fontWeight: 600, margin: '0 0 3px' }}>{item.title}</p>
                          <p style={{ color: 'var(--muted)', fontSize: 12, margin: 0 }}>Ch.{item.chapter} · Page {item.page}</p>
                        </div>
                        <span style={{ color: 'var(--muted)', fontSize: 11 }}>{fmtDate(item.readAt)}</span>
                      </Link>
                    ))}
                  </div>
                )
              }
            </>
          )}

          {/* BOOKMARKS */}
          {tab === 'bookmarks' && (
            <>
              <h2 style={sectionTitle}>Bookmarks</h2>
              {loading ? <Spinner /> : bookmarks.length === 0
                ? <Empty msg="No bookmarks yet. Bookmark pages while reading!" />
                : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {bookmarks.map(bm => (
                      <div key={bm.id} style={{
                        display: 'flex', alignItems: 'center', gap: 14,
                        background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px',
                      }}>
                        <img src={bm.coverUrl || bm.img} alt={bm.title} style={{ width: 42, height: 56, objectFit: 'cover', borderRadius: 6, background: 'var(--bg2)', flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <p style={{ color: 'var(--text)', fontSize: 14, fontWeight: 600, margin: '0 0 3px' }}>{bm.title}</p>
                          <p style={{ color: 'var(--muted)', fontSize: 12, margin: 0 }}>Ch.{bm.chapter} · Page {bm.page}</p>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <Link to={`/read/${bm.bookId}`} style={{
                            background: 'var(--accent)', color: '#fff', borderRadius: 7,
                            padding: '5px 12px', fontSize: 12, fontWeight: 600, textDecoration: 'none',
                          }}>Read</Link>
                          <button onClick={() => handleRemoveBm(bm.id)} style={{
                            background: 'rgba(239,68,68,0.15)', border: 'none',
                            color: '#f87171', borderRadius: 7, padding: '5px 8px',
                            cursor: 'pointer', display: 'flex', alignItems: 'center',
                          }}><X size={13} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              }
            </>
          )}

          {/* SETTINGS */}
          {tab === 'settings' && (
            <>
              <h2 style={sectionTitle}>Account Settings</h2>
              <div className="glass" style={{ padding: '24px', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="login-field">
                  <label>Username</label>
                  <input
                    value={editForm.username}
                    onChange={e => setEditForm(f => ({ ...f, username: e.target.value }))}
                    placeholder="your_handle"
                  />
                </div>
                <div className="login-field">
                  <label>Bio</label>
                  <textarea
                    value={editForm.bio}
                    onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))}
                    placeholder="Tell the community about yourself…"
                    rows={3}
                    style={{
                      background: 'var(--glass)', border: '1px solid var(--border)',
                      borderRadius: 8, padding: '10px 12px', fontSize: 14,
                      color: 'var(--text)', outline: 'none', resize: 'vertical', fontFamily: 'inherit',
                    }}
                  />
                </div>
                <div className="login-field">
                  <label>Email</label>
                  <input value={user.email} disabled style={{ opacity: 0.5 }} />
                  <span style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>Email cannot be changed here.</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
                  <button
                    onClick={handleSave}
                    className="login-submit"
                    style={{ flex: 'none', width: 'auto', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 6 }}
                  >
                    <Check size={15} /> Save Changes
                  </button>
                  {saveMsg && (
                    <span style={{ fontSize: 13, color: saveMsg === 'Saved!' ? '#22c55e' : '#f87171' }}>
                      {saveMsg}
                    </span>
                  )}
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '8px 0' }} />

                <button onClick={handleLogout} style={{
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                  color: '#f87171', borderRadius: 10, padding: '11px',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center',
                }}>
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const sectionTitle = { color: 'var(--text)', fontSize: 15, fontWeight: 700, marginBottom: 14, marginTop: 0 };

function Spinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '48px 0' }}>
      <motion.div
        style={{ width: 28, height: 28, border: '3px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
      />
    </div>
  );
}

function Empty({ msg }) {
  return (
    <div style={{ textAlign: 'center', padding: '56px 24px', color: 'var(--muted)' }}>
      <p style={{ fontSize: 30, marginBottom: 10 }}>🗂️</p>
      <p style={{ fontSize: 13 }}>{msg}</p>
    </div>
  );
}

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
