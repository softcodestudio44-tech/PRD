"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Lightbulb, Menu, X, User, LogOut, Plus, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout, loading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch — show nothing until client mount
  if (!mounted || loading) {
    return (
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                PRD<span className="text-primary">Space</span>
              </span>
            </Link>
            <div className="w-20 h-8 bg-surface rounded-lg animate-pulse" />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
              <Lightbulb className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              PRD<span className="text-primary">Space</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated && user ? (
              <>
                <Link href="/dashboard" className="px-3 py-2 rounded-lg text-sm text-textMuted hover:text-text hover:bg-surface transition-all">
                  Dashboard
                </Link>
                <Link href="/idea/new" className="btn-primary text-sm">
                  <Plus className="w-4 h-4" />
                  New Idea
                </Link>
                <div className="w-px h-6 bg-border mx-2" />
                <Link 
                  href={`/profile/${user.username}`} 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-textMuted hover:text-text hover:bg-surface transition-all"
                >
                  <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="capitalize">{user.username}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-textMuted hover:text-danger hover:bg-danger/10 transition-all"
                  title="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="px-4 py-2 text-sm text-textMuted hover:text-text transition-colors">
                  Log in
                </Link>
                <Link href="/auth/signup" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-textMuted hover:text-text hover:bg-surface transition-all"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 space-y-2">
          {isAuthenticated && user ? (
            <>
              <Link href="/dashboard" className="block px-3 py-2 rounded-lg text-sm hover:bg-surfaceHover transition-colors">
                Dashboard
              </Link>
              <Link href="/idea/new" className="block px-3 py-2 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
                New Idea
              </Link>
              <Link href={`/profile/${user.username}`} className="block px-3 py-2 rounded-lg text-sm hover:bg-surfaceHover transition-colors">
                <span className="capitalize">{user.username}</span>
              </Link>
              <button 
                onClick={logout} 
                className="block w-full text-left px-3 py-2 rounded-lg text-sm text-danger hover:bg-danger/10 transition-colors"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="block px-3 py-2 rounded-lg text-sm hover:bg-surfaceHover transition-colors">
                Log in
              </Link>
              <Link href="/auth/signup" className="block px-3 py-2 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
                Sign up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}