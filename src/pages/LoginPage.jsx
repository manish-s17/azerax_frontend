import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, LogIn, Sparkles, CheckCircle, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const BASE_URL = import.meta.env.VITE_API_URL || '';

async function apiFetch(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function Spinner() {
  return (
    <motion.div
      className="btn-spinner"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
    />
  );
}

export default function LoginPage() {
  const [tab, setTab]               = useState('password');
  const [identifier, setIdentifier] = useState('');
  const [pass, setPass]             = useState('');
  const [showPass, setShowPass]     = useState(false);
  const [error, setError]           = useState('');
  const [loading, setLoading]       = useState(false);
  const [magicSent, setMagicSent]   = useState(false);

  const nav = useNavigate();
  const [searchParams]  = useSearchParams();
  const { setUser, setToken } = useAuth();
  const redirect = searchParams.get('redirect') || '/';

  /* ── Password login ─────────────────────────────────────── */
  const submitPassword = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const isEmail = identifier.includes('@');
      const body = isEmail
        ? { email: identifier.trim().toLowerCase(), password: pass }
        : { username: identifier.trim(), password: pass };

      const data = await apiFetch('/api/auth/login', body);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('loggedIn', 'true');
      nav(redirect, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Magic link ─────────────────────────────────────────── */
  const submitMagic = async (e) => {
    e.preventDefault();
    if (!identifier.trim()) { setError('Enter your username or email.'); return; }
    setError('');
    setLoading(true);
    try {
      const isEmail = identifier.includes('@');
      const body = isEmail
        ? { email: identifier.trim().toLowerCase() }
        : { username: identifier.trim() };          // no password → backend sends magic link
      await apiFetch('/api/auth/login', body);
      setMagicSent(true);
    } catch (err) {
      setError(err.message || 'Could not send magic link. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (t) => { setTab(t); setError(''); setMagicSent(false); };

  return (
    <div className="login-page">
      <motion.div
        className="login-box glass"
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      >
        <div className="login-logo">AEZARX</div>
        <p className="login-sub">Sign in to your account</p>

        {/* Tab bar */}
        <div className="login-tabs">
          {[
            { key: 'password', icon: LogIn,     label: 'Password'   },
            { key: 'magic',    icon: Sparkles,  label: 'Magic Link' },
          ].map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              type="button"
              className={`login-tab ${tab === key ? 'active' : ''}`}
              onClick={() => switchTab(key)}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* ── Password tab ────────────────────────────────── */}
          {tab === 'password' && (
            <motion.form
              key="pw"
              onSubmit={submitPassword}
              className="login-form"
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 14 }}
              transition={{ duration: 0.18 }}
            >
              <div className="login-field">
                <label>Username or Email</label>
                <input
                  type="text"
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  placeholder="your_handle  or  you@example.com"
                  autoComplete="username email"
                  required
                />
              </div>

              <div className="login-field">
                <label>Password</label>
                <div className="pass-wrap">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={pass}
                    onChange={e => setPass(e.target.value)}
                    placeholder="••••••"
                    autoComplete="current-password"
                    required
                  />
                  <button type="button" className="pass-toggle" onClick={() => setShowPass(s => !s)}>
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {error && <p className="login-error">{error}</p>}

              <button type="submit" className="login-submit" disabled={loading}>
                {loading ? <Spinner /> : <><LogIn size={15} /> Sign In</>}
              </button>

              <p className="login-hint">
                No password?{' '}
                <button type="button" className="hint-link" onClick={() => switchTab('magic')}>
                  Send a magic link instead
                </button>
              </p>
            </motion.form>
          )}

          {/* ── Magic link tab ──────────────────────────────── */}
          {tab === 'magic' && !magicSent && (
            <motion.form
              key="magic"
              onSubmit={submitMagic}
              className="login-form"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.18 }}
            >
              <div className="magic-explain">
                <Sparkles size={15} className="magic-icon" />
                <p>
                  Enter your <strong>username</strong> or <strong>email</strong> and
                  we'll send a one-click sign-in link. No password needed.
                </p>
              </div>

              <div className="login-field">
                <label>Username or Email</label>
                <input
                  type="text"
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  placeholder="your_handle  or  you@example.com"
                  autoComplete="username email"
                  required
                />
              </div>

              {error && <p className="login-error">{error}</p>}

              <button type="submit" className="login-submit magic-btn" disabled={loading}>
                {loading ? <Spinner /> : <><Mail size={15} /> Send Magic Link</>}
              </button>
            </motion.form>
          )}

          {/* ── Magic sent confirmation ─────────────────────── */}
          {tab === 'magic' && magicSent && (
            <motion.div
              key="sent"
              className="magic-sent"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <CheckCircle size={44} className="magic-sent-icon" />
              <h3>Check your inbox!</h3>
              <p>
                We sent a sign-in link to <strong>{identifier}</strong>.
                It expires in <strong>15 minutes</strong>.
              </p>
              <button
                type="button"
                className="hint-link"
                style={{ marginTop: 14 }}
                onClick={() => { setMagicSent(false); setIdentifier(''); }}
              >
                Try a different address
              </button>
            </motion.div>
          )}

        </AnimatePresence>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--muted)' }}>
          Don&apos;t have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
