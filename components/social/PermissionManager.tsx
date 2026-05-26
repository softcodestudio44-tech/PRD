"use client";

import { useState } from "react";
import { Shield, UserCheck, UserX } from "lucide-react";
import { useToast } from "@/components/layout/ToastProvider";
import UserSearchInput from "./UserSearchInput";

interface PermissionManagerProps {
  prdId: string;
  currentEditors: string[];
  ownerUsername: string;
}

export default function PermissionManager({ prdId, currentEditors, ownerUsername }: PermissionManagerProps) {
  const [editors, setEditors] = useState(currentEditors);
  const { addToast } = useToast();

  const addEditor = (username: string) => {
    if (username === ownerUsername) {
      addToast("warning", "You are already the owner");
      return;
    }
    if (editors.includes(username)) {
      addToast("warning", "User already has edit access");
      return;
    }
    setEditors([...editors, username]);
    addToast("success", `@${username} granted edit access`);
  };

  const removeEditor = (username: string) => {
    setEditors(editors.filter((e) => e !== username));
    addToast("info", `@${username} edit access revoked`);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Manage Permissions</h2>
            <p className="text-sm text-textMuted">Control who can edit branches for this PRD</p>
          </div>
        </div>

        {/* Owner */}
        <div className="mb-6">
          <p className="text-sm font-medium text-textMuted mb-3 uppercase tracking-wider">Owner</p>
          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <UserCheck className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium">@{ownerUsername}</p>
              <p className="text-xs text-textMuted">Full control • Cannot be changed</p>
            </div>
          </div>
        </div>

        {/* Add Editor */}
        <div className="mb-6">
          <p className="text-sm font-medium text-textMuted mb-3 uppercase tracking-wider">Grant Edit Access</p>
          <UserSearchInput onSelect={addEditor} />
        </div>

        {/* Current Editors */}
        <div>
          <p className="text-sm font-medium text-textMuted mb-3 uppercase tracking-wider">
            Editors ({editors.length})
          </p>
          {editors.length === 0 ? (
            <p className="text-sm text-textMuted italic">No editors yet. Add collaborators above.</p>
          ) : (
            <div className="space-y-2">
              {editors.map((editor) => (
                <div
                  key={editor}
                  className="flex items-center justify-between p-3 bg-surfaceHover rounded-lg border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                      <UserCheck className="w-4 h-4 text-accent" />
                    </div>
                    <span className="font-medium">@{editor}</span>
                  </div>
                  <button
                    onClick={() => removeEditor(editor)}
                    className="p-1.5 rounded-lg text-textMuted hover:text-danger hover:bg-danger/10 transition-all"
                  >
                    <UserX className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Permission Rule Reminder */}
      <div className="card bg-surface/50 border-dashed border-border">
        <h3 className="font-medium mb-2 flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          Permission Rule
        </h3>
        <ul className="text-sm text-textMuted space-y-1.5 list-disc list-inside">
          <li><strong className="text-text">Owner:</strong> Full PRD + Edit + Permissions + Merge</li>
          <li><strong className="text-text">Editor:</strong> Full PRD + Branch edit only</li>
          <li><strong className="text-text">Everyone else:</strong> Scanty note only</li>
        </ul>
      </div>
    </div>
  );
}