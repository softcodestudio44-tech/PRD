import { Fingerprint } from "lucide-react";

interface FingerprintBadgeProps {
  fingerprint: string;
}

export default function FingerprintBadge({ fingerprint }: FingerprintBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surfaceHover border border-border">
      <Fingerprint className="w-3 h-3 text-textMuted" />
      <span className="text-xs font-mono text-textMuted tracking-wider">{fingerprint}</span>
    </div>
  );
}