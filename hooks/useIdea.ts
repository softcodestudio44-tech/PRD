"use client";

import { useState, useEffect } from "react";
import { mockIdeas } from "@/data/mockData";
import type { Idea } from "@/lib/types";

export function useIdea(id?: string) {
  const [idea, setIdea] = useState<Idea | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      if (id) {
        const found = mockIdeas.find((i) => i.id === id) || null;
        setIdea(found);
      } else {
        setIdeas(mockIdeas);
      }
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  const createIdea = async (data: Omit<Idea, "id" | "createdAt" | "updatedAt" | "owner" | "ownerId">) => {
    const newIdea: Idea = {
      ...data,
      id: `idea-${Date.now()}`,
      ownerId: "u1",
      owner: { id: "u1", username: "isaiah", email: "isaiah@example.com" },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setIdeas((prev) => [newIdea, ...prev]);
    return newIdea;
  };

  return {
    idea,
    ideas,
    loading,
    createIdea,
  };
}