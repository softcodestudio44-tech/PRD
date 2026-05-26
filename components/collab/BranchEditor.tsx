import PRDEditor from "@/components/prd/PRDEditor";
import type { PRD } from "@/lib/types";

interface BranchEditorProps {
  prd: PRD;
}

export default function BranchEditor({ prd }: BranchEditorProps) {
  return (
    <div className="space-y-6">
      <div className="card bg-warning/5 border-warning/20">
        <h3 className="font-semibold text-warning mb-2">Editing Branch</h3>
        <p className="text-sm text-textMuted">
          You are editing a shared branch. Changes will not affect the original PRD until the owner reviews and merges them.
        </p>
      </div>
      <PRDEditor prd={prd} mode="branch" />
    </div>
  );
}