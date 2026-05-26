"use client";

import { useState } from "react";
import IdeaCard from "@/components/dashboard/IdeaCard";
import ScantyNoteCard from "@/components/dashboard/ScantyNoteCard";
import FilterBar from "@/components/dashboard/FilterBar";
import Link from "next/link";
import { Plus, Lightbulb, FileText } from "lucide-react";
import { mockIdeas, mockScantyNotes } from "@/data/mockData";

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter ideas based on active tab
  const filteredIdeas = mockIdeas.filter((idea) => {
    if (activeFilter === "my ideas") return idea.owner.username === "isaiah";
    if (activeFilter === "my prds") return false; // No PRDs in mock yet
    if (activeFilter === "scanty") return false; // Scanty notes are separate
    if (activeFilter === "collaborating") return idea.owner.username !== "isaiah";
    return true; // "all" shows everything
  });

  // Search filter
  const searchedIdeas = searchQuery
    ? filteredIdeas.filter(
        (i) =>
          i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : filteredIdeas;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Dashboard</h1>
          <p className="text-textMuted text-sm">Your ideas and the community's scanty notes</p>
        </div>
        <Link href="/idea/new" className="btn-primary">
          <Plus className="w-4 h-4" />
          New Idea
        </Link>
      </div>

      {/* Filters */}
      <FilterBar
        onSearch={setSearchQuery}
        onFilterChange={setActiveFilter}
        activeFilter={activeFilter}
      />

      {/* Split View */}
      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left: Your Ideas */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-5 h-5 text-warning" />
            <h2 className="text-xl font-semibold">
              {activeFilter === "all" ? "All Ideas" : activeFilter === "my ideas" ? "My Ideas" : "Ideas"}
            </h2>
            <span className="badge bg-surfaceHover text-textMuted border border-border ml-2">
              {searchedIdeas.length}
            </span>
          </div>

          {searchedIdeas.length === 0 ? (
            <div className="card bg-surface/50 border-dashed border-border text-center py-12">
              <p className="text-textMuted mb-2">No ideas found.</p>
              <Link href="/idea/new" className="text-primary hover:underline text-sm">
                Create your first idea
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {searchedIdeas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}

          {/* PRD Section */}
          <div className="flex items-center gap-2 mb-2 pt-4">
            <FileText className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-semibold">My PRDs</h2>
            <span className="badge bg-surfaceHover text-textMuted border border-border ml-2">
              0
            </span>
          </div>
          <div className="card bg-surface/50 border-dashed border-border text-center py-12">
            <p className="text-textMuted text-sm">
              No PRDs yet. Select an idea and click "Generate PRD" to create one.
            </p>
          </div>
        </div>

        {/* Right: Public Scanty Notes Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-5 h-5 text-textMuted" />
            <h2 className="text-xl font-semibold">Scanty Notes</h2>
            <span className="badge bg-surfaceHover text-textMuted border border-border ml-2">
              {mockScantyNotes.length}
            </span>
          </div>

          <div className="space-y-4">
            {mockScantyNotes.map((note) => (
              <ScantyNoteCard key={note.id} note={note} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}