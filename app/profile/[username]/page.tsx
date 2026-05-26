"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import ProfileHeader from "@/components/social/ProfileHeader";
import ScantyNoteCard from "@/components/dashboard/ScantyNoteCard";
import { useAuth } from "@/hooks/useAuth";
import { mockUsers, mockScantyNotes } from "@/data/mockData";
import type { User } from "@/lib/types";

export default function ProfilePage() {
  const params = useParams();
  const { user: currentUser, updateProfile } = useAuth();
  const username = params.username as string;

  const [profileData, setProfileData] = useState(() => {
    const found = mockUsers.find((u) => u.username === username);
    return found || {
      id: `user-${username}`,
      username: username,
      email: `${username}@example.com`,
      bio: "",
      techStack: [],
    } as User;
  });

  const isOwnProfile = currentUser?.username === username;

  const handleUpdateProfile = (bio: string, techStack: string[]) => {
    const updated = { ...profileData, bio, techStack };
    setProfileData(updated);
    if (isOwnProfile && updateProfile) {
      updateProfile({ bio, techStack });
    }
  };

  const userNotes = mockScantyNotes.filter((note) => note.owner.username === username);

  const stats = {
    ideas: isOwnProfile ? 12 : profileData ? Math.floor(Math.random() * 15) + 1 : 0,
    prds: isOwnProfile ? 8 : profileData ? Math.floor(Math.random() * 10) + 1 : 0,
    collaborations: isOwnProfile ? 5 : profileData ? Math.floor(Math.random() * 8) : 0,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <ProfileHeader
        user={profileData}
        stats={stats}
        isOwnProfile={isOwnProfile}
        onUpdate={handleUpdateProfile}
      />

      <div>
        <h2 className="text-xl font-semibold mb-4">Public Scanty Notes</h2>
        {userNotes.length === 0 ? (
          <div className="card bg-surface/50 border-dashed border-border text-center py-12">
            <p className="text-textMuted">
              {isOwnProfile 
                ? "You haven't published any scanty notes yet." 
                : `@${username} hasn't published any scanty notes yet.`}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {userNotes.map((note) => (
              <ScantyNoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}