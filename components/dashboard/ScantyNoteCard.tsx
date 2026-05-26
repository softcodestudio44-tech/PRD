import Link from "next/link";
import { FileText, Tag, User, ArrowUpRight } from "lucide-react";
import { truncateText } from "@/lib/utils";
import type { ScantyNote } from "@/lib/types";

interface ScantyNoteCardProps {
  note: ScantyNote;
}

export default function ScantyNoteCard({ note }: ScantyNoteCardProps) {
  return (
    <div className="card card-hover group">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 bg-accent/10 rounded-lg">
          <FileText className="w-5 h-5 text-accent" />
        </div>
        <span className="badge bg-surfaceHover text-textMuted border border-border text-xs">
          Scanty Note
        </span>
      </div>
      
      <h3 className="font-semibold text-lg mb-2">{note.title}</h3>
      
      <div className="scanty-blur mb-4">
        <p className="text-sm text-textMuted leading-relaxed">
          {truncateText(note.summary, 180)}
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {note.tags.map((tag) => (
          <span key={tag} className="badge bg-surfaceHover text-textMuted border border-border">
            <Tag className="w-3 h-3 mr-1" />
            {tag}
          </span>
        ))}
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Link
          href={`/profile/${note.owner.username}`}
          className="flex items-center gap-2 text-sm text-textMuted hover:text-primary transition-colors"
        >
          <User className="w-4 h-4" />
          <span className="capitalize">{note.owner.username}</span>
        </Link>
        <Link
          href={`/prd/${note.prdId}`}
          className="text-sm text-primary hover:underline flex items-center gap-1"
        >
          View teaser
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}