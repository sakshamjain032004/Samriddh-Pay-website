import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { api, formatApiError } from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null=checking, false=guest, obj=authed
  const [demoRole, setDemoRole] = useState(null); // 'farmer' | 'merchant' | null
  
  // Track Supabase Session
  const [session, setSession] = useState(null);

  const loadMe = useCallback(async () => {
    // 1. Check Supabase Auth First
    try {
      const { data: { session: currentSession }, error } = await supabase.auth.getSession();
      if (currentSession && !error) {
        setSession(currentSession);
        // Map supabase user to our user object format
        const profile = {
          id: currentSession.user.id,
          email: currentSession.user.email,
          role: currentSession.user.user_metadata?.role || "farmer",
          name: currentSession.user.user_metadata?.name || "Supabase User",
          isSupabase: true
        };
        setUser(profile);
        return;
      }
    } catch (e) {
      console.warn("Supabase auth check failed, falling back to legacy token.");
    }

    // 2. Fallback to Legacy (MongoDB) Token if Supabase is not active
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

  useEffect(() => {
    loadMe();
    
    // Listen for Supabase auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        const profile = {
          id: session.user.id,
          email: session.user.email,
          role: session.user.user_metadata?.role || "farmer",
          name: session.user.user_metadata?.name || "Supabase User",
          isSupabase: true
        };
        setUser(profile);
      } else {
        // Only log out if there's no legacy token either
        if (!localStorage.getItem("sp_token")) {
          setUser(false);
        }
      }
    });
    
    return () => subscription.unsubscribe();
  }, [loadMe]);

  const login = async ({ identifier, password, role }) => {
    // Attempt Supabase login
    const email = identifier.includes("@") ? identifier : `${identifier}@samriddhpay.local`;
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (!error && data.session) {
      // Check if role matches user metadata (optional safety)
      const userRole = data.user.user_metadata?.role || "farmer";
      if (userRole !== role && role) {
        // Technically they logged in, but wrong portal
        await supabase.auth.signOut();
        throw new Error(`This account is registered as a ${userRole}. Please login from the correct portal.`);
      }
      setDemoRole(null);
      return data.user;
    }

    // If Supabase fails, attempt legacy MongoDB API login
    try {
      const legacyRes = await api.post("/auth/login", { identifier, password, role });
      localStorage.setItem("sp_token", legacyRes.data.token);
      setUser(legacyRes.data.user);
      setDemoRole(null);
      return legacyRes.data.user;
    } catch (apiError) {
      // Throw the original supabase error if it was a real attempt, else throw legacy
      if (error && error.message !== "Invalid login credentials") throw error;
      throw apiError;
    }
  };

  const register = async (payload) => {
    // Use Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email: payload.email || payload.mobile + "@samriddhpay.local", // Fallback for mobile-only
      password: payload.password,
      options: {
        data: {
          name: payload.name,
          role: payload.role,
          mobile: payload.mobile,
          business_name: payload.business_name || null
        }
      }
    });

    if (error) {
      // Fallback to legacy MongoDB
      try {
        const legacyRes = await api.post("/auth/register", payload);
        localStorage.setItem("sp_token", legacyRes.data.token);
        setUser(legacyRes.data.user);
        setDemoRole(null);
        return legacyRes.data.user;
      } catch (apiError) {
        throw error || apiError; 
      }
    }

    setDemoRole(null);
    return data.user;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("sp_token");
    setUser(false);
    setDemoRole(null);
  };

  const resetPassword = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/reset-password",
    });
    if (error) throw error;
  };

  const startDemo = (role) => setDemoRole(role);
  const exitDemo = () => setDemoRole(null);

  return (
    <AuthContext.Provider value={{ user, session, demoRole, login, register, logout, resetPassword, startDemo, exitDemo, reload: loadMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export { formatApiError };
