import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, {
  clearStoredToken,
  getStoredToken,
  setStoredToken,
  setUnauthorizedHandler,
  TOKEN_STORAGE_KEY,
} from '../services/api.js';

const AuthContext = createContext({
  admin: null,
  loading: true,
  isAuthenticated: false,
  setAdmin: () => {},
  login: async () => {},
  verifyTwoFactor: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    clearStoredToken();
    setAdmin(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  useEffect(() => {
    let active = true;

    async function verifySession() {
      clearStoredToken();
      if (active) {
        setAdmin(null);
        setLoading(false);
      }
    }

    verifySession();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data?.requiresTwoFactor) {
      return {
        requiresTwoFactor: true,
        tempToken: res.data.tempToken,
      };
    }
    const { token, admin: adminData } = res.data;
    setStoredToken(token);
    setAdmin(adminData);
    return { requiresTwoFactor: false, admin: adminData };
  };

  const verifyTwoFactor = async (tempToken, code) => {
    const res = await api.post('/auth/login/2fa', { tempToken, code });
    const { token, admin: adminData } = res.data;
    setStoredToken(token);
    setAdmin(adminData);
    return adminData;
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        setAdmin,
        loading,
        isAuthenticated: Boolean(admin),
        login,
        verifyTwoFactor,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
