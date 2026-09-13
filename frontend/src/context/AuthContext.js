import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api, formatApiError } from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null=checking, false=guest, obj=authed
  const [demoRole, setDemoRole] = useState(null); // 'farmer' | 'merchant' | null

  const loadMe = useCallback(async () => {
    const token = localStorage.getItem("sp_token");
    if (!token) { setUser(false); return; }
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
    } catch {
      localStorage.removeItem("sp_token");
      setUser(false);
    }
  }, []);

  useEffect(() => { loadMe(); }, [loadMe]);

  const login = async ({ identifier, password, role }) => {
    const { data } = await api.post("/auth/login", { identifier, password, role });
    localStorage.setItem("sp_token", data.token);
    setUser(data.user);
    setDemoRole(null);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("sp_token", data.token);
    setUser(data.user);
    setDemoRole(null);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("sp_token");
    setUser(false);
    setDemoRole(null);
  };

  const startDemo = (role) => setDemoRole(role);
  const exitDemo = () => setDemoRole(null);

  return (
    <AuthContext.Provider value={{ user, demoRole, login, register, logout, startDemo, exitDemo, reload: loadMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export { formatApiError };
