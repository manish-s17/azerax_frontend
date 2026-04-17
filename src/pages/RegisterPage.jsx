import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { apiRegister } from '../services/api';
import { useAuth } from '../context/AuthContext';

function strengthScore(pw) {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['', '#ef4444', '#f97316', '#eab308', '#22c55e'];

export default function RegisterPage() {
  const nav = useNavigate();
  const { setUser, setToken } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    if (!form.username.trim() || form.username.length < 3) return 'Username must be at least 3 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Enter a valid email address.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (form.password !== form.confirm) return 'Passwords do not match.';
    return null;
  };

  const submit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    try {
      const data = await apiRegister(form.username, form.email, form.password);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('loggedIn', 'true');
      setDone(true);
      setTimeout(() => nav('/profile'), 1600);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const score = strengthScore(form.password);

  return (
    <div className="login-page">
      <motion.div
        className="login-box glass"
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        style={{ maxWidth: 400 }}
      >
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center', padding: '24px 0' }}
            >
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, margin: '0 auto 16px', color: '#fff'
              }}>✓</div>
              <p style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: '0 0 6px' }}>Account created!</p>
              <p style={{ color: 'var(--muted)', fontSize: 13 }}>Redirecting to your profile…</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="login-logo">AEZARX</div>
              <p className="login-sub">Create your account</p>

              <form onSubmit={submit} className="login-form">
                {/* Username */}
                <div className="login-field">
                  <label>Username</label>
                  <input
                    type="text"
                    value={form.username}
                    onChange={set('username')}
                    placeholder="your_handle"
                    autoComplete="username"
                    required
                  />
                </div>

                {/* Email */}
                <div className="login-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                {/* Password */}
                <div className="login-field">
                  <label>Password</label>
                  <div className="pass-wrap">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={form.password}
                      onChange={set('password')}
                      placeholder="Min. 6 characters"
                      autoComplete="new-password"
                      required
                    />
                    <button type="button" className="pass-toggle" onClick={() => setShowPass(v => !v)}>
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {/* Strength bar */}
                  {form.password && (
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginTop: 6 }}>
                      {[1,2,3,4].map(i => (
                        <div key={i} style={{
                          flex: 1, height: 3, borderRadius: 2,
                          background: score >= i ? STRENGTH_COLORS[score] : 'rgba(255,255,255,0.1)',
                          transition: 'background 0.3s'
                        }} />
                      ))}
                      <span style={{ fontSize: 10, color: STRENGTH_COLORS[score] || 'var(--muted)', minWidth: 34 }}>
                        {STRENGTH_LABELS[score]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Confirm */}
                <div className="login-field">
                  <label>Confirm Password</label>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.confirm}
                    onChange={set('confirm')}
                    placeholder="Repeat password"
                    autoComplete="new-password"
                    required
                  />
                </div>

                {error && <p className="login-error">{error}</p>}

                <button type="submit" className="login-submit" disabled={loading}>
                  {loading
                    ? <motion.div className="btn-spinner" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }} />
                    : <><UserPlus size={15} /> Create Account</>
                  }
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--muted)' }}>
                Already have an account?{' '}
                <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>
                  Sign In
                </Link>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
