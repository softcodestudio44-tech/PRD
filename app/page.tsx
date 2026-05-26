"use client";

import Link from "next/link";
import { Lightbulb, FileText, GitBranch, Shield, ArrowRight, Sparkles, Users, Lock, Zap, Code, Layers } from "lucide-react";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-24 pb-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="hero-glow w-[600px] h-[600px] bg-primary top-1/4 left-1/2 -translate-x-1/2" />
          <div className="hero-glow w-[400px] h-[400px] bg-accent top-1/3 left-1/4 animate-float" style={{ animationDelay: "2s" }} />
          <div className="hero-glow w-[300px] h-[300px] bg-primary top-1/2 right-1/4 animate-float" style={{ animationDelay: "4s" }} />
          
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        {/* Floating Icons */}
        <div className="absolute top-20 left-10 animate-float hidden lg:block" style={{ animationDelay: "0s" }}>
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
            <Code className="w-6 h-6 text-primary" />
          </div>
        </div>
        <div className="absolute top-32 right-16 animate-float hidden lg:block" style={{ animationDelay: "1.5s" }}>
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/20">
            <Layers className="w-6 h-6 text-accent" />
          </div>
        </div>
        <div className="absolute bottom-20 left-20 animate-float hidden lg:block" style={{ animationDelay: "3s" }}>
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
            <Zap className="w-6 h-6 text-primary" />
          </div>
        </div>

        {/* Badge */}
        <div 
          className={`inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm text-primary mb-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>Built for developers who think before they code</span>
        </div>

        {/* Heading */}
        <h1 
          className={`text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Ideas deserve <br />
          <span className="gradient-text">structure</span>
        </h1>

        {/* Subheading */}
        <p 
          className={`text-lg sm:text-xl text-textMuted max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Drop raw ideas. Turn them into structured PRDs. Let trusted peers edit a shared branch — only you decide when to merge.
        </p>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <Link href="/auth/signup" className="btn-primary text-lg px-8 py-4 animate-glow">
            Start Building
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/dashboard" className="btn-secondary text-lg px-8 py-4">
            Explore Feed
          </Link>
        </div>

        {/* Stats */}
        <div 
          className={`flex items-center justify-center gap-8 mt-16 transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {[
            { value: "10K+", label: "Ideas Created" },
            { value: "5K+", label: "PRDs Generated" },
            { value: "2K+", label: "Developers" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-textMuted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Lightbulb className="w-6 h-6 text-warning" />}
            title="Drop Ideas"
            description="Jot down concepts with tech tags. No pressure, no structure required at first."
            delay={0}
          />
          <FeatureCard
            icon={<FileText className="w-6 h-6 text-accent" />}
            title="Generate PRDs"
            description="Turn raw ideas into structured Product Requirement Documents with one click."
            delay={100}
          />
          <FeatureCard
            icon={<GitBranch className="w-6 h-6 text-success" />}
            title="Branch & Merge"
            description="Grant edit access to peers. They work on a branch. You review diffs and merge."
            delay={200}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Create", desc: "Drop your idea with a title, description, and tech tags.", icon: <Lightbulb className="w-5 h-5" /> },
            { step: "02", title: "Generate", desc: "Click 'Generate PRD' to structure your idea into sections.", icon: <Sparkles className="w-5 h-5" /> },
            { step: "03", title: "Collaborate", desc: "Grant edit access. Peers work on a shared branch.", icon: <Users className="w-5 h-5" /> },
            { step: "04", title: "Merge", desc: "Review red/green diffs. Merge or discard. You own the decision.", icon: <Lock className="w-5 h-5" /> },
          ].map((item, index) => (
            <div 
              key={item.step} 
              className="relative group"
            >
              <div className="card card-hover h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-primary/30 group-hover:text-primary/60 transition-colors">{item.step}</span>
                  <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors">{item.icon}</div>
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-sm text-textMuted leading-relaxed">{item.desc}</p>
              </div>
              {index < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border group-hover:bg-primary/30 transition-colors" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Permission Rule Highlight */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="card border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl animate-pulse-slow">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">The Permission Rule</h3>
              <p className="text-textMuted text-sm leading-relaxed mb-4">
                Every PRD has three views. Owners see everything. Editors see full content and can branch. Everyone else sees only a scanty note — title, summary, and a link to the owner.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="badge bg-success/10 text-success border border-success/20">Owner: Full Control</span>
                <span className="badge bg-accent/10 text-accent border border-accent/20">Editor: Branch Access</span>
                <span className="badge bg-surfaceHover text-textMuted border border-border">Viewer: Scanty Note Only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="card bg-primary/5 border-primary/20 py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Ready to structure your next idea?</h2>
            <p className="text-textMuted mb-8 max-w-lg mx-auto">
              Join developers who think before they build. No credit card required.
            </p>
            <Link href="/auth/signup" className="btn-primary text-lg px-8 py-4 animate-glow">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay + 300);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`card card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4 group-hover:bg-primary/20 transition-colors">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-textMuted leading-relaxed">{description}</p>
    </div>
  );
}