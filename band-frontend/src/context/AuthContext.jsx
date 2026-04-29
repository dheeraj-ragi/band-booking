import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  extractAuthToken,
  extractAuthUser,
  extractEnvelopeData,
} from "../utils/apiEnvelope";

const AuthContext = createContext(null);

const USER_KEY = "user";
const TOKEN_KEY = "token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const persistUser = useCallback((nextUser) => {
    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }
    setUser(nextUser);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      clearSession();
      return;
    }
    try {
      const res = await API.get("/me");
      const u = extractEnvelopeData(res);
      if (u) persistUser(u);
      else clearSession();
    } catch {
      clearSession();
    }
  }, [clearSession, persistUser]);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const raw = localStorage.getItem(USER_KEY);
    if (!token) {
      setLoading(false);
      return;
    }
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem(USER_KEY);
      }
    }
    (async () => {
      await refreshUser();
      setLoading(false);
    })();
  }, [refreshUser]);

  const loginFromResponse = useCallback(
    (res) => {
      const token = extractAuthToken(res);
      const u = extractAuthUser(res);
      if (token) localStorage.setItem(TOKEN_KEY, token);
      if (u) persistUser(u);
    },
    [persistUser]
  );

  const logout = useCallback(async () => {
    try {
      await API.post("/logout");
    } catch {
      /* still clear locally */
    }
    clearSession();
    navigate("/login", { replace: true });
  }, [clearSession, navigate]);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "admin",
      loginFromResponse,
      logout,
      refreshUser,
      persistUser,
    }),
    [user, loading, loginFromResponse, logout, refreshUser, persistUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
