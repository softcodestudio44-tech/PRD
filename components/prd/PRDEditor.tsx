"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, GripVertical, Save, ArrowLeft } from "lucide-react";
import { useToast } from "@/components/layout/ToastProvider";
import type { PRD, PRDSection } from "@/lib/types";

interface PRDEditorProps {
  prd: PRD;
  mode: "edit" | "branch";
}

export default function PRDEditor({ prd, mode }: PRDEditorProps) {
  const [sections, setSections] = useState<PRDSection[]>(prd.sections);
  const [title, setTitle] = useState(prd.title);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const { addToast } = useToast();
  const isBranchMode = mode === "branch";

  const addSection = () => {
    setSections([
      ...sections,
      {
        id: `section-${Date.now()}`,
        heading: "New Section",
        content: "",
      },
    ]);
  };

  const updateSection = (id: string, field: keyof PRDSection, value: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const removeSection = (id: string) => {
    if (sections.length === 1) {
      addToast("warning", "PRD must have at least one section");
      return;
    }
    setSections(sections.filter((s) => s.id !== id));
  };

  const handleSave = async () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      addToast("success", isBranchMode ? "Branch saved successfully" : "PRD updated successfully");
      router.push(`/prd/${prd.id}`);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => router.back()}
          className="btn-secondary w-full sm:w-auto justify-center"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to PRD
        </button>
        <div className="flex items-center gap-3">
          {isBranchMode && (
            <span className="badge bg-warning/10 text-warning border border-warning/20">
              Branch Mode
            </span>
          )}
          <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-50">
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : isBranchMode ? "Save to Branch" : "Save PRD"}
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="card">
        <label className="block text-sm font-medium mb-2 text-textMuted">PRD Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input text-xl font-semibold"
          placeholder="Enter PRD title..."
        />
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {sections.map((section, index) => (
          <div key={section.id} className="card group">
            <div className="flex items-center gap-3 mb-4">
              <GripVertical className="w-5 h-5 text-textMuted cursor-grab" />
              <span className="text-sm font-mono text-textMuted">Section {index + 1}</span>
              <button
                onClick={() => removeSection(section.id)}
                className="ml-auto p-1.5 rounded-lg text-textMuted hover:text-danger hover:bg-danger/10 transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <input
              type="text"
              value={section.heading}
              onChange={(e) => updateSection(section.id, "heading", e.target.value)}
              className="input font-semibold mb-3"
              placeholder="Section heading..."
            />
            
            <textarea
              value={section.content}
              onChange={(e) => updateSection(section.id, "content", e.target.value)}
              className="input min-h-[200px] resize-y font-mono text-sm"
              placeholder="Write your section content here..."
            />
          </div>
        ))}
      </div>

      {/* Add Section */}
      <button
        onClick={addSection}
        className="w-full py-4 border-2 border-dashed border-border rounded-xl text-textMuted hover:text-primary hover:border-primary/50 transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Section
      </button>
    </div>
  );
}