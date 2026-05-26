"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface FilterBarProps {
  onSearch: (query: string) => void;
  onFilterChange: (filter: string) => void;
  activeFilter: string;
}

export default function FilterBar({ onSearch, onFilterChange, activeFilter }: FilterBarProps) {
  const [searchValue, setSearchValue] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filters = [
    { id: "all", label: "All" },
    { id: "ideas", label: "My Ideas" },
    { id: "prds", label: "My PRDs" },
    { id: "scanty", label: "Scanty Notes" },
    { id: "collab", label: "Collaborating" },
  ];

  const techTags = ["React", "Node.js", "Python", "Mobile", "AI", "DevOps", "Design"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
          <input
            type="text"
            placeholder="Search ideas, PRDs, or tags..."
            className="input pl-10"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => { setSearchValue(""); onSearch(""); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted hover:text-text"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn-secondary ${showFilters ? "border-primary text-primary" : ""}`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeFilter === filter.id
                ? "bg-primary text-white"
                : "bg-surface text-textMuted hover:text-text hover:bg-surfaceHover border border-border"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Tech Tags */}
      {showFilters && (
        <div className="card bg-surface/50">
          <p className="text-sm font-medium mb-3 text-textMuted">Filter by tech stack</p>
          <div className="flex flex-wrap gap-2">
            {techTags.map((tag) => (
              <button
                key={tag}
                className="px-3 py-1.5 rounded-lg text-xs bg-surfaceHover text-textMuted hover:text-text hover:border-primary/30 border border-border transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}