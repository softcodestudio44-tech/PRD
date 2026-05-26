"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GitMerge, X, Check, ArrowLeft } from "lucide-react";
import { useToast } from "@/components/layout/ToastProvider";
import DiffSection from "./DiffSection";
import type { DiffItem } from "@/lib/types";

interface DiffReviewProps {
  prdId: string;
  diffs: DiffItem[];
}

export default function DiffReview({ prdId, diffs }: DiffReviewProps) {
  const [processing, setProcessing] = useState(false);
  const router = useRouter();
  const { addToast } = useToast();

  const handleMerge = async () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      addToast("success", "Branch merged successfully. PRD updated.");
      router.push(`/prd/${prdId}`);
    }, 1500);
  };

  const handleDiscard = async () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      addToast("info", "Branch discarded. No changes applied.");
      router.push(`/prd/${prdId}`);
    }, 1500);
  };

  const stats = {
    added: diffs.filter((d) => d.type === "added").length,
    removed: diffs.filter((d) => d.type === "removed").length,
    modified: diffs.filter((d) => d.type === "modified").length,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button onClick={() => router.back()} className="btn-secondary w-full sm:w-auto justify-center">
          <ArrowLeft className="w-4 h-4" />
          Back to PRD
        </button>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            onClick={handleDiscard}
            disabled={processing}
            className="btn-danger w-full sm:w-auto justify-center"
          >
            <X className="w-4 h-4" />
            Discard
          </button>
          <button
            onClick={handleMerge}
            disabled={processing}
            className="btn-primary bg-success hover:bg-success/80 text-black w-full sm:w-auto justify-center"
          >
            <GitMerge className="w-4 h-4" />
            {processing ? "Merging..." : "Merge Branch"}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-4">
        <div className="card py-3 px-4 flex items-center gap-2 bg-success/5 border-success/20">
          <div className="w-3 h-3 rounded bg-success" />
          <span className="text-sm font-medium">{stats.added} Added</span>
        </div>
        <div className="card py-3 px-4 flex items-center gap-2 bg-danger/5 border-danger/20">
          <div className="w-3 h-3 rounded bg-danger" />
          <span className="text-sm font-medium">{stats.removed} Removed</span>
        </div>
        <div className="card py-3 px-4 flex items-center gap-2 bg-warning/5 border-warning/20">
          <div className="w-3 h-3 rounded bg-warning" />
          <span className="text-sm font-medium">{stats.modified} Modified</span>
        </div>
      </div>

      {/* Diff Sections */}
      <div className="space-y-4">
        {diffs.map((diff) => (
          <DiffSection key={diff.sectionId} diff={diff} />
        ))}
      </div>
    </div>
  );
}