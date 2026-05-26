import Link from "next/link";
import { FileText, GitBranch, Settings, Edit, Fingerprint, Clock, User } from "lucide-react";
import { formatDate } from "@/lib/utils";
import FingerprintBadge from "./FingerprintBadge";
import BranchStatusBanner from "@/components/collab/BranchStatusBanner";
import type { PRD, PermissionLevel } from "@/lib/types";

interface PRDViewerProps {
  prd: PRD;
  permission: PermissionLevel;
  hasPendingBranch: boolean;
}

export default function PRDViewer({ prd, permission, hasPendingBranch }: PRDViewerProps) {
  const isOwner = permission === "owner";
  const isEditor = permission === "editor";

  return (
    <div className="space-y-6">
      {/* Branch Status Banner */}
      {hasPendingBranch && isOwner && (
        <BranchStatusBanner prdId={prd.id} branchStatus="pending" />
      )}

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="badge bg-accent/10 text-accent border border-accent/20">
              <FileText className="w-3 h-3 mr-1" />
              PRD
            </span>
            <FingerprintBadge fingerprint={prd.fingerprint} />
          </div>
          <h1 className="text-3xl font-bold mb-2">{prd.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-textMuted">
            <Link href={`/profile/${prd.owner.username}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <User className="w-4 h-4" />
              <span className="capitalize">{prd.owner.username}</span>
            </Link>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {formatDate(prd.updatedAt)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          {isOwner && (
            <>
              <Link href={`/prd/${prd.id}/edit`} className="btn-primary">
                <Edit className="w-4 h-4" />
                Edit PRD
              </Link>
              <Link href={`/permissions/${prd.id}`} className="btn-secondary">
                <Settings className="w-4 h-4" />
                Permissions
              </Link>
            </>
          )}
          {isEditor && (
            <Link href={`/branch/${prd.id}`} className="btn-primary">
              <GitBranch className="w-4 h-4" />
              Edit Branch
            </Link>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {prd.sections.map((section, index) => (
          <div key={section.id} className="card">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-sm font-bold text-primary">
                {index + 1}
              </span>
              <h2 className="text-xl font-semibold">{section.heading}</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-textMuted leading-relaxed whitespace-pre-wrap">
                {section.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Info */}
      {prd.editors.length > 0 && (
        <div className="card bg-surface/50">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-primary" />
            Collaborators with branch access
          </h3>
          <div className="flex flex-wrap gap-2">
            {prd.editors.map((editor) => (
              <Link
                key={editor}
                href={`/profile/${editor}`}
                className="badge bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                @{editor}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}