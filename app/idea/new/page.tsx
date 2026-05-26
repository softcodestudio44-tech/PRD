"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lightbulb, Plus, X, ArrowRight, Tag } from "lucide-react";
import { useToast } from "@/components/layout/ToastProvider";
import { mockIdeas } from "@/data/mockData";
import type { Idea } from "@/lib/types";

export default function NewIdeaPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { addToast } = useToast();

  const addTag = () => {
    if (!tagInput.trim()) return;
    if (tags.includes(tagInput.trim())) {
      addToast("warning", "Tag already added");
      return;
    }
    if (tags.length >= 8) {
      addToast("warning", "Maximum 8 tags allowed");
      return;
    }
    setTags([...tags, tagInput.trim()]);
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tags.length === 0) {
      addToast("error", "Add at least one tech tag");
      return;
    }
    setLoading(true);

    // FIXED: Create idea object and push to mock data
    const newIdea: Idea = {
      id: `idea-${Date.now()}`,
      title,
      description,
      tags,
      ownerId: "u1",
      owner: { id: "u1", username: "isaiah", email: "isaiah@example.com" },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Add to mock data array so dashboard and detail page can find it
    mockIdeas.unshift(newIdea);

    setTimeout(() => {
      setLoading(false);
      addToast("success", "Idea created! View it now.");
      // Navigate to the new idea detail page
      router.push(`/idea/${newIdea.id}`);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-warning/10 rounded-lg">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <h1 className="text-3xl font-bold">New Idea</h1>
        </div>
        <p className="text-textMuted">Drop your raw concept. You'll turn it into a structured PRD next.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Idea Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., AI-Powered Code Review Bot"
              className="input"
              required
              maxLength={100}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your idea in a few sentences. What's the problem? Who's it for? What makes it different?"
              className="input min-h-[150px] resize-y"
              required
              maxLength={500}
            />
            <p className="text-xs text-textMuted mt-1 text-right">{description.length}/500</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tech Tags</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="e.g., React, Node.js, AI"
                  className="input pl-10"
                />
              </div>
              <button type="button" onClick={addTag} className="btn-secondary">
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {tags.map((tag) => (
                  <span key={tag} className="badge bg-primary/10 text-primary border border-primary/20 flex items-center gap-1">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-danger transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link href="/dashboard" className="btn-secondary">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? "Creating..." : "Create Idea"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}