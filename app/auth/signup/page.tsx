import SignupForm from "@/components/auth/SignupForm";
import { Lightbulb } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-[calc(100vh-4rem-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Lightbulb className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Create your account</h1>
          <p className="text-textMuted text-sm">Start turning ideas into structured PRDs</p>
        </div>
        <div className="card">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}