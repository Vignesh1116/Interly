import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  apiFetch,
  getStoredProfileId,
  getStoredToken,
  setStoredProfileId,
  setStoredToken,
} from "../lib/api";
import { LearnerProfile, UserAccount } from "../types";

interface AuthContextValue {
  user: UserAccount | null;
  activeProfile: LearnerProfile | null;
  contentOverview: any | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, fullName: string, password: string) => Promise<void>;
  demoLogin: () => Promise<void>;
  logout: () => void;
  switchProfile: (profileId: number) => Promise<void>;
  refreshUser: () => Promise<void>;
  refreshContent: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [activeProfile, setActiveProfile] = useState<LearnerProfile | null>(null);
  const [contentOverview, setContentOverview] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadContent = useCallback(async () => {
    try {
      const data = await apiFetch("/api/content/overview");
      setContentOverview(data);
    } catch (err) {
      console.error("Failed to load content overview:", err);
    }
  }, []);

  const syncUserAndProfile = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setActiveProfile(null);
      setContentOverview(null);
      setLoading(false);
      return;
    }

    try {
      const me: UserAccount = await apiFetch("/api/auth/me");
      setUser(me);
      const savedProfId = getStoredProfileId();
      const matched =
        me.profiles.find((p) => p.id === savedProfId) || me.profiles[0] || null;
      if (matched) {
        setStoredProfileId(matched.id);
        setActiveProfile(matched);
      }
      await loadContent();
      setError(null);
    } catch (err: any) {
      setStoredToken(null);
      setStoredProfileId(null);
      setUser(null);
      setActiveProfile(null);
      setError(err.message || "Session expired");
    } finally {
      setLoading(false);
    }
  }, [loadContent]);

  useEffect(() => {
    syncUserAndProfile();
  }, [syncUserAndProfile]);

  const login = async (email: string, password: string) => {
    const res = await apiFetch<{ access_token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setStoredToken(res.access_token);
    setStoredProfileId(null);
    setLoading(true);
    await syncUserAndProfile();
  };

  const register = async (email: string, fullName: string, password: string) => {
    const res = await apiFetch<{ access_token: string }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, full_name: fullName, password }),
    });
    setStoredToken(res.access_token);
    setStoredProfileId(null);
    setLoading(true);
    await syncUserAndProfile();
  };

  const demoLogin = async () => {
    const res = await apiFetch<{ access_token: string }>("/api/auth/demo-login", {
      method: "POST",
    });
    setStoredToken(res.access_token);
    setStoredProfileId(null);
    setLoading(true);
    await syncUserAndProfile();
  };

  const logout = () => {
    setStoredToken(null);
    setStoredProfileId(null);
    setUser(null);
    setActiveProfile(null);
    setContentOverview(null);
  };

  const switchProfile = async (profileId: number) => {
    if (!user) return;
    const nextProf = user.profiles.find((p) => p.id === profileId);
    if (!nextProf) return;
    setStoredProfileId(profileId);
    setActiveProfile(nextProf);
    await loadContent();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        activeProfile,
        contentOverview,
        loading,
        error,
        login,
        register,
        demoLogin,
        logout,
        switchProfile,
        refreshUser: syncUserAndProfile,
        refreshContent: loadContent,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
