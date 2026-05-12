/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type JwtPayload = {
  sub?: string;
  roles?: string[] | string;
  exp?: number;
};

type AuthContextValue = {
  isAuthenticated: boolean;
  roles: string[];
  username?: string;
  loading: boolean;
  login: (token: string, remember?: boolean) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function decodeJwt(token: string): JwtPayload | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;

    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    setToken(stored);
    setLoading(false);
  }, []);

  // login/logout zarządzają tokenem + storage
  const login = (newToken: string, remember = true) => {
    setToken(newToken);
    if (remember) {
      localStorage.setItem("token", newToken);
      sessionStorage.removeItem("token");
    } else {
      sessionStorage.setItem("token", newToken);
      localStorage.removeItem("token");
    }
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
  };

  const { isAuthenticated, roles, username } = useMemo(() => {
    if (!token) {
      return {
        isAuthenticated: false,
        roles: [] as string[],
        username: undefined,
      };
    }
    const payload = decodeJwt(token);
    if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
      return {
        isAuthenticated: false,
        roles: [] as string[],
        username: undefined,
      };
    }
    const rawRoles = payload.roles;
    const rolesArr = Array.isArray(rawRoles)
      ? rawRoles
      : rawRoles
      ? [rawRoles]
      : [];
    return {
      isAuthenticated: true,
      roles: rolesArr,
      username: payload.sub,
    };
  }, [token]);

  const value: AuthContextValue = {
    isAuthenticated,
    roles,
    username,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
