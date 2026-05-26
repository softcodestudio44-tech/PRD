import { Plus, Minus, Pencil } from "lucide-react";
import type { DiffItem } from "@/lib/types";

interface DiffSectionProps {
  diff: DiffItem;
}

export default function DiffSection({ diff }: DiffSectionProps) {
  const icons = {
    added: <Plus className="w-4 h-4 text-success" />,
    removed: <Minus className="w-4 h-4 text-danger" />,
    modified: <Pencil className="w-4 h-4 text-warning" />,
  };

  const borders = {
    added: "border-success/30 bg-success/5",
    removed: "border-danger/30 bg-danger/5",
    modified: "border-warning/30 bg-warning/5",
  };

  return (
    <div className={`card ${borders[diff.type]} border-l-4`}>
      <div className="flex items-center gap-3 mb-4">
        {icons[diff.type]}
        <h3 className="font-semibold">{diff.heading}</h3>
        <span className={`badge ml-auto ${
          diff.type === "added" ? "bg-success/10 text-success" :
          diff.type === "removed" ? "bg-danger/10 text-danger" :
          "bg-warning/10 text-warning"
        }`}>
          {diff.type}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Original */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-textMuted uppercase tracking-wider">Original</p>
          <div className="bg-surface rounded-lg p-4 border border-border">
            <p className="text-sm text-textMuted whitespace-pre-wrap font-mono leading-relaxed">
              {diff.original || <span className="italic opacity-50">(empty)</span>}
            </p>
          </div>
        </div>

        {/* Modified */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-textMuted uppercase tracking-wider">Modified</p>
          <div className={`rounded-lg p-4 border ${
            diff.type === "added" ? "bg-success/10 border-success/20" :
            diff.type === "removed" ? "bg-danger/10 border-danger/20" :
            "bg-warning/10 border-warning/20"
          }`}>
            <p className="text-sm whitespace-pre-wrap font-mono leading-relaxed">
              {diff.modified || <span className="italic opacity-50">(empty)</span>}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}