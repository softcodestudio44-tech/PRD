import Link from "next/link";
import { Lightbulb, Tag, Clock, ArrowUpRight } from "lucide-react";
import { truncateText, formatDate } from "@/lib/utils";
import type { Idea } from "@/lib/types";

interface IdeaCardProps {
  idea: Idea;
}

export default function IdeaCard({ idea }: IdeaCardProps) {
  return (
    <Link href={`/idea/${idea.id}`} className="block">
      <div className="card card-hover group h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 bg-warning/10 rounded-lg">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <ArrowUpRight className="w-4 h-4 text-textMuted opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
          {idea.title}
        </h3>
        
        <p className="text-sm text-textMuted mb-4 leading-relaxed">
          {truncateText(idea.description, 120)}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {idea.tags.map((tag) => (
            <span key={tag} className="badge bg-primary/10 text-primary border border-primary/20">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-2 text-xs text-textMuted pt-4 border-t border-border">
          <Clock className="w-3 h-3" />
          <span>{formatDate(idea.createdAt)}</span>
          <span className="mx-1">•</span>
          <span className="capitalize">{idea.owner.username}</span>
        </div>
      </div>
    </Link>
  );
}