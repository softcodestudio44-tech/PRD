"use client";

import { useState, useEffect } from "react";
import { mockPRDs } from "@/data/mockData";
import type { PRD, PermissionLevel } from "@/lib/types";

export function usePRD(id?: string) {
  const [prd, setPrd] = useState<PRD | null>(null);
  const [loading, setLoading] = useState(true);
  const [permission, setPermission] = useState<PermissionLevel>("viewer");

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      if (id) {
        const found = mockPRDs.find((p) => p.id === id) || null;
        setPrd(found);
        // Mock permission logic
        if (found?.ownerId === "u1") {
          setPermission("owner");
        } else if (found?.editors.includes("isaiah")) {
          setPermission("editor");
        } else {
          setPermission("viewer");
        }
      }
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  const updatePRD = async (data: Partial<PRD>) => {
    if (!prd) return;
    const updated = { ...prd, ...data, updatedAt: new Date().toISOString() };
    setPrd(updated);
    return updated;
  };

  return {
    prd,
    loading,
    permission,
    updatePRD,
  };
}