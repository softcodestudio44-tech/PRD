"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Lightbulb, Tag, Clock, ArrowRight, Sparkles, User, FileText } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { mockIdeas } from "@/data/mockData";

export default function IdeaDetailPage() {
  const params = useParams();
  const ideaId = params.id as string;
  const idea = mockIdeas.find((i) => i.id === ideaId);

  if (!idea) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-textMuted">Idea not found</p>
      </div>
    );
  }

  const hasPRD = false;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card space-y-6">
        <div className="flex items-start justify-between">
          <div className="p-3 bg-warning/10 rounded-xl">
            <Lightbulb className="w-6 h-6 text-warning" />
          </div>
          {hasPRD ? (
            <span className="badge bg-success/10 text-success border border-success/20">
              <FileText className="w-3 h-3 mr-1" />
              PRD Generated
            </span>
          ) : (
            <span className="badge bg-surfaceHover text-textMuted border border-border">
              Raw Idea
            </span>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{idea.title}</h1>
          <p className="text-textMuted leading-relaxed text-lg">{idea.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-textMuted">
          <Link
            href={`/profile/${idea.owner.username}`}
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <User className="w-4 h-4" />
            <span className="capitalize">{idea.owner.username}</span>
          </Link>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {formatDate(idea.createdAt)}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {idea.tags.map((tag) => (
            <span key={tag} className="badge bg-primary/10 text-primary border border-primary/20">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-6 border-t border-border flex flex-wrap gap-3">
          {hasPRD ? (
            <Link href={`/prd/${ideaId}`} className="btn-primary">
              <FileText className="w-4 h-4" />
              View PRD
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link href={`/idea/${ideaId}/generate`} className="btn-primary">
              <Sparkles className="w-4 h-4" />
              Generate PRD
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          <Link href={`/idea/${ideaId}/edit`} className="btn-secondary">
            Edit Idea
          </Link>
        </div>
      </div>
    </div>
  );
}