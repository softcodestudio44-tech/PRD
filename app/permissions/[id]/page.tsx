"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PermissionManager from "@/components/social/PermissionManager";

export default function PermissionsPage() {
  const params = useParams();
  const router = useRouter();
  const prdId = params.id as string;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <button onClick={() => router.back()} className="btn-secondary">
        <ArrowLeft className="w-4 h-4" />
        Back to PRD
      </button>
      <PermissionManager
        prdId={prdId}
        currentEditors={["sarah_dev", "backend_king"]}
        ownerUsername="isaiah"
      />
    </div>
  );
}