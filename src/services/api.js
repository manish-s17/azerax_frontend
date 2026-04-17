// ─────────────────────────────────────────────────────────────
// AEZARX — API Service
//
// In Docker: nginx proxies /api → backend, so BASE_URL is empty.
// In local dev: set VITE_API_URL=http://localhost:4000 in .env
// ─────────────────────────────────────────────────────────────
export const BASE_URL = import.meta.env.VITE_API_URL || '';

const getToken = () => localStorage.getItem('aezarx_token');

async function req(path, options = {}) {
  const token   = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res  = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw { status: res.status, message: data.error || 'Request failed' };
  return data;
}

// ── AUTH ─────────────────────────────────────────────────────

/** POST /api/auth/register  →  { success, token, user } */
export const apiRegister = (username, email, password) =>
  req('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });

/**
 * POST /api/auth/login
 *
 * Pass (emailOrUsername, password) for password login.
 * Pass (emailOrUsername)           for magic link (no password).
 *
 * The backend auto-detects email vs username via the presence of "@".
 */
export function apiLogin(emailOrUsername, password) {
  const isEmail = typeof emailOrUsername === 'string' && emailOrUsername.includes('@');
  const body = {
    ...(isEmail
      ? { email: emailOrUsername.trim().toLowerCase() }
      : { username: emailOrUsername.trim() }),
    ...(password ? { password } : {}),
  };
  return req('/api/auth/login', { method: 'POST', body: JSON.stringify(body) });
}

/** POST /api/auth/logout  →  { success } */
export const apiLogout = () =>
  req('/api/auth/logout', { method: 'POST' });

/** GET /api/auth/me  →  { success, user } */
export const apiMe = () => req('/api/auth/me');

// ── USERS ────────────────────────────────────────────────────

export const apiGetUser           = (id)          => req(`/api/users/${id}`);
export const apiUpdateUser        = (id, payload) => req(`/api/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const apiGetLibrary        = (id)          => req(`/api/users/${id}/library`);
export const apiAddToLibrary      = (id, bookId)  => req(`/api/users/${id}/library`, { method: 'POST', body: JSON.stringify({ bookId }) });
export const apiRemoveFromLibrary = (id, bookId)  => req(`/api/users/${id}/library/${bookId}`, { method: 'DELETE' });
export const apiGetHistory        = (id)          => req(`/api/users/${id}/history`);
export const apiGetBookmarks      = (id)          => req(`/api/users/${id}/bookmarks`);
export const apiAddBookmark       = (id, bookId, chapter, page) =>
  req(`/api/users/${id}/bookmarks`, { method: 'POST', body: JSON.stringify({ bookId, chapter, page }) });
export const apiRemoveBookmark    = (id, bmId)    => req(`/api/users/${id}/bookmarks/${bmId}`, { method: 'DELETE' });

/** PUT /api/users/:id/avatar (multipart) */
export const apiUploadAvatar = async (id, file) => {
  const form = new FormData();
  form.append('avatar', file);
  const res  = await fetch(`${BASE_URL}/api/users/${id}/avatar`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: form,
  });
  const data = await res.json();
  if (!res.ok) throw { status: res.status, message: data.error };
  return data;
};

// ── MANGA / READER ────────────────────────────────────────────

/**
 * GET /api/manga/:bookId/chapter/:chapter
 * Returns { success, bookId, chapter, totalPages, bookTitle,
 *           pages: [{ page, url, alt }] }
 * Images are served from /manga-pages/{bookId}/{chapter}/{filename}
 */
export const apiGetChapter     = (bookId, chapter) => req(`/api/manga/${bookId}/chapter/${chapter}`);
export const apiGetChapterList = (bookId)           => req(`/api/manga/${bookId}/chapters`);
export const apiSaveProgress   = (bookId, ch, page) =>
  req(`/api/manga/${bookId}/chapter/${ch}/progress`, { method: 'POST', body: JSON.stringify({ page }) });

// ── CART / ORDERS ─────────────────────────────────────────────

export const apiGetCart       = ()               => req('/api/cart');
export const apiAddCart       = (bookId, qty = 1)=> req('/api/cart', { method: 'POST', body: JSON.stringify({ bookId, quantity: qty }) });
export const apiRemoveCart    = (itemId)         => req(`/api/cart/${itemId}`, { method: 'DELETE' });
export const apiCheckout      = (payload)        => req('/api/orders', { method: 'POST', body: JSON.stringify(payload) });
export const apiGetOrders     = ()               => req('/api/orders');

// ── NEWS ──────────────────────────────────────────────────────

export const apiGetNews = (category, page = 1) => {
  const q = new URLSearchParams({ page: String(page) });
  if (category) q.set('category', category);
  return req(`/api/news?${q}`);
};

// ── TRENDING ──────────────────────────────────────────────────

export const apiGetTrending = (type = 'manga', period = 'week') =>
  req(`/api/trending?type=${type}&period=${period}`);
