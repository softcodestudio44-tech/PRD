"use client";

import { useState, useEffect, useCallback } from "react";

interface AuthUser {
  id: string;
  username: string;
  email: string;
  bio?: string;
  techStack?: string[];
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("prdspace_user");
    if (stored) {
      try {
        const parsedUser = JSON.parse(stored);
        setUser(parsedUser);
      } catch {
        localStorage.removeItem("prdspace_user");
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const username = email.split("@")[0] || "isaiah";
    const mockUser: AuthUser = {
      id: "u1",
      username: username,
      email: email,
      bio: "",
      techStack: [],
    };
    localStorage.setItem("prdspace_user", JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  }, []);

  const signup = useCallback(async (username: string, email: string, password: string) => {
    const mockUser: AuthUser = {
      id: "u1",
      username: username,
      email: email,
      bio: "",
      techStack: [],
    };
    localStorage.setItem("prdspace_user", JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  }, []);

  const updateProfile = useCallback((data: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...data };
      localStorage.setItem("prdspace_user", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("prdspace_user");
    setUser(null);
    window.location.href = "/auth/login";
  }, []);

  // Prevent hydration mismatch — return loading state until mounted
  if (!mounted) {
    return {
      user: null,
      loading: true,
      isAuthenticated: false,
      login,
      signup,
      logout,
      updateProfile,
    };
  }

  return {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    updateProfile,
  };
}