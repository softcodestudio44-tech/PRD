"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Sparkles, ArrowLeft, FileText, Loader2, Check, Wand2 } from "lucide-react";
import { useToast } from "@/components/layout/ToastProvider";
import { mockIdeas } from "@/data/mockData";

export default function GeneratePRDPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast } = useToast();
  const [generating, setGenerating] = useState(false);
  const [step, setStep] = useState(0);

  const ideaId = params.id as string;
  const idea = mockIdeas.find((i) => i.id === ideaId);

  if (!idea) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-textMuted">Idea not found</p>
      </div>
    );
  }

  const steps = [
    { label: "Analyzing idea structure...", icon: <Wand2 className="w-5 h-5" /> },
    { label: "Generating PRD sections...", icon: <Sparkles className="w-5 h-5" /> },
    { label: "Creating fingerprint...", icon: <FileText className="w-5 h-5" /> },
    { label: "Finalizing...", icon: <Check className="w-5 h-5" /> },
  ];

  const handleGenerate = async () => {
    setGenerating(true);
    for (let i = 0; i < steps.length; i++) {
      setStep(i);
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
    setGenerating(false);
    addToast("success", "PRD generated successfully!");
    router.push(`/prd/prd-${ideaId}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => router.back()} className="btn-secondary mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Idea
      </button>

      <div className="card space-y-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">Generate PRD</h1>
          <p className="text-textMuted max-w-md mx-auto">
            Turn <strong className="text-text">{idea.title}</strong> into a structured Product Requirement Document.
          </p>
        </div>

        <div className="bg-surfaceHover rounded-xl p-6 border border-border">
          <div className="flex items-center gap-2 mb-3">
            <span className="badge bg-warning/10 text-warning border border-warning/20 text-xs">
              Raw Idea
            </span>
          </div>
          <h3 className="font-semibold mb-2">{idea.title}</h3>
          <p className="text-sm text-textMuted">{idea.description}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {idea.tags.map((tag) => (
              <span key={tag} className="badge bg-primary/10 text-primary border border-primary/20 text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {generating && (
          <div className="space-y-4">
            {steps.map((s, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                  index === step
                    ? "bg-primary/10 border border-primary/20"
                    : index < step
                    ? "bg-success/10 border border-success/20"
                    : "bg-surfaceHover border border-border opacity-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    index === step
                      ? "bg-primary/20 text-primary"
                      : index < step
                      ? "bg-success/20 text-success"
                      : "bg-surface text-textMuted"
                  }`}
                >
                  {index < step ? <Check className="w-5 h-5" /> : s.icon}
                </div>
                <div className="flex-1">
                  <p
                    className={`font-medium ${
                      index === step ? "text-primary" : index < step ? "text-success" : "text-textMuted"
                    }`}
                  >
                    {s.label}
                  </p>
                </div>
                {index === step && (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                )}
              </div>
            ))}
          </div>
        )}

        {!generating && (
          <button onClick={handleGenerate} className="btn-primary w-full justify-center text-lg py-4">
            <Sparkles className="w-5 h-5" />
            Generate PRD from this Idea
          </button>
        )}

        {!generating && (
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3 p-4 bg-surfaceHover rounded-xl">
              <FileText className="w-5 h-5 text-accent mt-0.5" />
              <div>
                <p className="font-medium mb-1">Structured Sections</p>
                <p className="text-textMuted">Overview, Goals, Architecture, User Stories</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-surfaceHover rounded-xl">
              <Wand2 className="w-5 h-5 text-accent mt-0.5" />
              <div>
                <p className="font-medium mb-1">Unique Fingerprint</p>
                <p className="text-textMuted">Immutable ID for version tracking</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}