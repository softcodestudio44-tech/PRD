import Link from "next/link";
import { GitBranch, AlertCircle, ArrowRight } from "lucide-react";

interface BranchStatusBannerProps {
  prdId: string;
  branchStatus: "pending" | "merged" | "discarded";
}

export default function BranchStatusBanner({ prdId, branchStatus }: BranchStatusBannerProps) {
  if (branchStatus !== "pending") return null;

  return (
    <div className="card bg-warning/5 border-warning/20">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-warning/10 rounded-lg">
          <AlertCircle className="w-5 h-5 text-warning" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-warning mb-1">Pending Branch Changes</h3>
          <p className="text-sm text-textMuted mb-4">
            A collaborator has submitted changes to this PRD. Review the diff and decide whether to merge or discard.
          </p>
          <Link
            href={`/diff/${prdId}`}
            className="btn-primary bg-warning hover:bg-warning/80 text-black"
          >
            Review Changes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}