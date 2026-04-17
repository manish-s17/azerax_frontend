


/*

import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aezarx_user')); } catch { return null; }
  });
  const [token, setTokenState] = useState(() => localStorage.getItem('aezarx_token'));

  const setUser = (u) => {
    setUserState(u);
    if (u) localStorage.setItem('aezarx_user', JSON.stringify(u));
    else localStorage.removeItem('aezarx_user');
  };

  const setToken = (t) => {
    setTokenState(t);
    if (t) localStorage.setItem('aezarx_token', t);
    else localStorage.removeItem('aezarx_token');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('loggedIn');
  };

  const isLoggedIn = !!token && !!user;

  return (
    <AuthContext.Provider value={{ user, setUser, token, setToken, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);


*/


import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aezarx_user'));
    } catch {
      return null;
    }
  });

  const [token, setTokenState] = useState(() =>
    localStorage.getItem('aezarx_token')
  );

  const setUser = (u) => {
    setUserState(u);
    if (u) localStorage.setItem('aezarx_user', JSON.stringify(u));
    else localStorage.removeItem('aezarx_user');
  };

  const setToken = (t) => {
    setTokenState(t);
    if (t) localStorage.setItem('aezarx_token', t);
    else localStorage.removeItem('aezarx_token');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const isLoggedIn = !!token && !!user;

  return (
    <AuthContext.Provider value={{ user, setUser, token, setToken, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);