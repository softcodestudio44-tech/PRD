"use client";

import { useState } from "react";
import { User, Calendar, Lightbulb, FileText, GitBranch, X, Save, MapPin, PenLine } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useToast } from "@/components/layout/ToastProvider";
import type { User as UserType } from "@/lib/types";

interface ProfileHeaderProps {
  user: UserType;
  stats: {
    ideas: number;
    prds: number;
    collaborations: number;
  };
  isOwnProfile: boolean;
  onUpdate?: (bio: string, techStack: string[]) => void;
}

export default function ProfileHeader({ user, stats, isOwnProfile, onUpdate }: ProfileHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: user.bio || "",
    techStack: user.techStack?.join(", ") || "",
  });
  const { addToast } = useToast();

  const handleSave = () => {
    const techArray = editForm.techStack.split(",").map(t => t.trim()).filter(Boolean);
    if (onUpdate) {
      onUpdate(editForm.bio, techArray);
    }
    addToast("success", "Profile updated!");
    setIsEditing(false);
  };

  const hasBio = user.bio && user.bio.trim().length > 0;
  const hasTechStack = user.techStack && user.techStack.length > 0;

  return (
    <div>
      <div className="card">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-primary/10 rounded-2xl flex items-center justify-center border-2 border-primary/20 relative">
              <User className="w-12 h-12 md:w-16 md:h-16 text-primary/50" />
              {isOwnProfile && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="absolute -bottom-2 -right-2 p-2 bg-primary rounded-lg text-white hover:bg-primaryHover transition-colors shadow-lg"
                  title="Edit Profile"
                >
                  <PenLine className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-1">@{user.username}</h1>
                <p className="text-textMuted">{user.email}</p>
              </div>
              {isOwnProfile && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="btn-secondary hidden md:flex"
                >
                  <PenLine className="w-4 h-4" />
                  Edit Profile
                </button>
              )}
            </div>

            {/* Bio Section */}
            {hasBio ? (
              <p className="text-text leading-relaxed max-w-xl">{user.bio}</p>
            ) : (
              isOwnProfile && (
                <div className="p-4 bg-primary/5 border border-dashed border-primary/20 rounded-xl">
                  <p className="text-textMuted text-sm mb-2">No bio yet. Tell others about yourself.</p>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="text-primary text-sm hover:underline flex items-center gap-1"
                  >
                    <PenLine className="w-3 h-3" />
                    Add bio
                  </button>
                </div>
              )
            )}

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-4 text-sm text-textMuted">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {hasTechStack ? (
                  <span>{user.techStack?.join(", ")}</span>
                ) : (
                  isOwnProfile ? (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="text-primary hover:underline"
                    >
                      Add tech stack
                    </button>
                  ) : (
                    <span>No tech stack added</span>
                  )
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>Joined Jan 15, 2026</span>
              </div>
            </div>

            {/* Tech Stack Tags */}
            {hasTechStack && (
              <div className="flex flex-wrap gap-2">
                {user.techStack?.map((tech) => (
                  <span key={tech} className="badge bg-primary/10 text-primary border border-primary/20">
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="flex gap-6 pt-4 border-t border-border">
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.ideas}</p>
                <p className="text-xs text-textMuted flex items-center gap-1 mt-1">
                  <Lightbulb className="w-3 h-3" /> Ideas
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.prds}</p>
                <p className="text-xs text-textMuted flex items-center gap-1 mt-1">
                  <FileText className="w-3 h-3" /> PRDs
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.collaborations}</p>
                <p className="text-xs text-textMuted flex items-center gap-1 mt-1">
                  <GitBranch className="w-3 h-3" /> Collabs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Edit Profile</h2>
              <button 
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-lg text-textMuted hover:text-text hover:bg-surfaceHover transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5">
              {/* Bio */}
              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  placeholder="Tell us about yourself, your experience, what you build..."
                  className="input min-h-[120px] resize-y"
                  maxLength={300}
                />
                <p className="text-xs text-textMuted mt-1 text-right">{editForm.bio.length}/300</p>
              </div>

              {/* Tech Stack */}
              <div>
                <label className="block text-sm font-medium mb-2">Tech Stack</label>
                <input
                  type="text"
                  value={editForm.techStack}
                  onChange={(e) => setEditForm({ ...editForm, techStack: e.target.value })}
                  placeholder="React, TypeScript, Node.js, PostgreSQL..."
                  className="input"
                />
                <p className="text-xs text-textMuted mt-1">Separate technologies with commas</p>
              </div>

              {/* Avatar Upload */}
              <div>
                <label className="block text-sm font-medium mb-2">Profile Picture</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center border-2 border-dashed border-primary/30">
                    <User className="w-8 h-8 text-primary/50" />
                  </div>
                  <button type="button" className="btn-secondary text-sm">
                    Upload Photo
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-border">
              <button 
                onClick={() => setIsEditing(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="btn-primary"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}