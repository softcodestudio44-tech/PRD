"use client";

import { useState } from "react";
import { Search, User, Loader2 } from "lucide-react";

interface UserSearchInputProps {
  onSelect: (username: string) => void;
}

export default function UserSearchInput({ onSelect }: UserSearchInputProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const mockUsers = ["sarah_dev", "design_guru", "backend_king", "frontend_queen", "dev_ops_99"];

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const filtered = mockUsers.filter((u) => u.toLowerCase().includes(value.toLowerCase()));
      setResults(filtered);
      setLoading(false);
      setShowResults(true);
    }, 300);
  };

  const handleSelect = (username: string) => {
    onSelect(username);
    setQuery("");
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by username..."
          className="input pl-10"
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted animate-spin" />
        )}
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-xl z-50 overflow-hidden">
          {results.map((username) => (
            <button
              key={username}
              onClick={() => handleSelect(username)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surfaceHover transition-colors text-left"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium">@{username}</span>
            </button>
          ))}
        </div>
      )}

      {showResults && query.length >= 2 && results.length === 0 && !loading && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-xl z-50 p-4 text-center text-sm text-textMuted">
          No users found
        </div>
      )}
    </div>
  );
}