
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useSearchParams, useNavigate } from 'react-router-dom';
import { CartProvider } from './hooks/useCart';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MangaPage from './pages/MangaPage';
import TrendingPage from './pages/TrendingPage';
import NewsPage from './pages/NewsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserProfilePage from './pages/UserProfilePage';
import ReaderPage from './pages/ReaderPage';
import { useRef } from 'react';

function MagicLoginRedirect() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const { setUser, setToken } = useAuth();

  const hasRun = useRef(false); // ✅ ADD THIS

  useEffect(() => {
    if (hasRun.current) return;   // ✅ PREVENT DOUBLE RUN
    hasRun.current = true;

    console.log("🔥 MagicLoginRedirect started");

    const token = params.get('token');
    console.log("TOKEN:", token);

    if (!token) {
      nav('/login');
      return;
    }

    fetch(`http://localhost:4000/auth/magic-login?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        return data;
      })
      .then((data) => {
        if (data.success && data.token) {
          console.log("✅ Login success");

          setToken(data.token);
          setUser(data.user);

          nav('/', { replace: true });
        } else {
          nav('/login?error=invalid', { replace: true });
        }
      })
      .catch((err) => {
        console.error("❌ ERROR:", err);
        nav('/login?error=failed', { replace: true });
      });

  }, [params, nav, setUser, setToken]);

  return (
    <div className="login-page">
      <div className="login-box glass" style={{ textAlign: 'center', padding: 48 }}>
        <div className="login-logo">AEZARX</div>
        <p style={{ color: 'var(--muted)', marginTop: 16 }}>
          Signing you in…
        </p>
      </div>
    </div>
  );
}


/* Handles the /magic-login?token=XYZ redirect from email */
/*
function MagicLoginRedirect() {
  const [params]         = useSearchParams();
  const nav              = useNavigate();
  const { setUser, setToken } = useAuth();
  const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  useEffect(() => {
    const token = params.get('token');
    if (!token) { nav('/login'); return; }

    fetch(`${BASE}/magic-login?token=${token}`)
      .then(r => r.json())
      .then(data => {
        if (data.success && data.token) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem('loggedIn', 'true');
          nav('/', { replace: true });
        } else {
          nav('/login?error=magic_link_invalid', { replace: true });
        }
      })
      .catch(() => nav('/login?error=magic_link_failed', { replace: true }));
  }, []);   // eslint-disable-line

  return (
    <div className="login-page">
      <div className="login-box glass" style={{ textAlign: 'center', padding: 48 }}>
        <div className="login-logo">AEZARX</div>
        <p style={{ color: 'var(--muted)', marginTop: 16 }}>Signing you in…</p>
      </div>
    </div>
  );
}

*/



/*  it was code form ct */
/*

function MagicLoginRedirect() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const { setUser, setToken } = useAuth();

  useEffect(() => {
    console.log("🔥 MagicLoginRedirect started");

    const token = params.get('token');
    console.log("TOKEN:", token);

    if (!token) {
      console.log("❌ No token found");
      nav('/login');
      return;
    }

    fetch(`http://localhost:4000/auth/magic-login?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        console.log("STATUS:", res.status);

        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data = await res.json();
        console.log("DATA:", data);
        return data;
      })
      .then((data) => {
        if (data.success && data.token) {
          console.log("✅ Login success");

          // ✅ Update context
          setToken(data.token);
          setUser(data.user);

          // ❌ DO NOT use 'loggedIn'
          // ❌ DO NOT manually store here (context already does it)

          // ✅ Redirect
          nav('/profile', { replace: true });

        } else {
          console.log("❌ Invalid token");
          nav('/login?error=magic_link_invalid', { replace: true });
        }
      })
      .catch((err) => {
        console.error("❌ ERROR:", err);
        alert("Login failed. Check console.");
        nav('/login?error=magic_link_failed', { replace: true });
      });

  }, [params, nav, setUser, setToken]);

  return (
    <div className="login-page">
      <div className="login-box glass" style={{ textAlign: 'center', padding: 48 }}>
        <div className="login-logo">AEZARX</div>
        <p style={{ color: 'var(--muted)', marginTop: 16 }}>
          Signing you in…
        </p>
      </div>
    </div>
  );
}

*/


  


export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Full-screen pages — no sidebar layout */}

            
            <Route path="/read/:bookId"  element={<ReaderPage />} />
            <Route path="/login"         element={<LoginPage />} />
            <Route path="/register"      element={<RegisterPage />} />
            <Route path="/magic-login"   element={<MagicLoginRedirect />} />  

            {/* Main app with sidebar layout */}
            
            <Route element={<Layout />}>
              <Route path="/"         element={<HomePage />} />
              <Route path="/manga"    element={<MangaPage />} />
              <Route path="/trending" element={<TrendingPage />} />
              <Route path="/news"     element={<NewsPage />} />
              <Route path="/cart"     element={<CartPage />} />
              <Route path="/profile"  element={<UserProfilePage />} />
              <Route path="/wishlist" element={<PlaceholderPage title="Wishlist"      icon="♡" />} />
              <Route path="/reading"  element={<PlaceholderPage title="Reading List"  icon="📖" />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

function PlaceholderPage({ title, icon }) {
  return (
    <div className="inner-page">
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <span style={{ fontSize: '3rem' }}>{icon}</span>
        <h2 style={{ fontSize: '1.5rem', marginTop: 12 }}>{title}</h2>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Coming soon…</p>
      </div>
    </div>
  );
}


