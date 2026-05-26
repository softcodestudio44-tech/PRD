"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import BranchEditor from "@/components/collab/BranchEditor";

const mockPRD = {
  id: "prd-1",
  ideaId: "1",
  title: "AI-Powered Code Review Bot — PRD",
  sections: [
    {
      id: "s1",
      heading: "Overview",
      content: "A GitHub bot that leverages Large Language Models to provide contextual code review suggestions.",
    },
    {
      id: "s2",
      heading: "Goals & Objectives",
      content: "• Reduce code review turnaround time by 40%\n• Standardize review quality across the team",
    },
  ],
  ownerId: "u1",
  owner: { id: "u1", username: "isaiah", email: "isaiah@example.com" },
  editors: ["sarah_dev"],
  fingerprint: "A7B3C9D2",
  createdAt: "2026-05-10T12:00:00Z",
  updatedAt: "2026-05-11T08:30:00Z",
};

export default function BranchPage() {
  const router = useRouter();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <button onClick={() => router.back()} className="btn-secondary">
        <ArrowLeft className="w-4 h-4" />
        Back to PRD
      </button>
      <BranchEditor prd={mockPRD} />
    </div>
  );
}