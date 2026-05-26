import Link from "next/link";
import { Lightbulb, Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">PRDSpace</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-textMuted">
            <Link href="/" className="hover:text-text transition-colors">Home</Link>
            <Link href="/dashboard" className="hover:text-text transition-colors">Dashboard</Link>
            <span>© 2026</span>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="p-2 rounded-lg text-textMuted hover:text-text hover:bg-surfaceHover transition-all">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg text-textMuted hover:text-text hover:bg-surfaceHover transition-all">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}