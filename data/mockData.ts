import type { Idea, PRD, ScantyNote, User, DiffItem, Branch } from "@/lib/types";

export const mockUsers: User[] = [
  {
    id: "u1",
    username: "isaiah",
    email: "isaiah@example.com",
    bio: "Full-stack developer building tools for developers. Obsessed with clean architecture and great UX.",
    techStack: ["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL"],
  },
  {
    id: "u2",
    username: "sarah_dev",
    email: "sarah@example.com",
    bio: "Full-stack developer passionate about clean architecture and developer tooling.",
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "u3",
    username: "design_guru",
    email: "guru@example.com",
    bio: "Design engineer bridging the gap between design and code.",
    techStack: ["Figma", "React", "Tailwind", "Framer"],
  },
  {
    id: "u4",
    username: "backend_king",
    email: "backend@example.com",
    bio: "Distributed systems engineer. Redis, Kafka, and Kubernetes are my playground.",
    techStack: ["Go", "Rust", "Kafka", "Kubernetes", "Redis"],
  },
];

export const mockIdeas: Idea[] = [
  {
    id: "idea-1",
    title: "AI-Powered Code Review Bot",
    description: "A GitHub bot that uses LLMs to review pull requests with contextual suggestions based on your team's coding standards and past review patterns.",
    tags: ["AI", "Node.js", "DevOps"],
    ownerId: "u1",
    owner: mockUsers[0],
    createdAt: "2026-05-10T10:00:00Z",
    updatedAt: "2026-05-10T10:00:00Z",
  },
  {
    id: "idea-2",
    title: "Real-time Collaborative Terminal",
    description: "A web-based terminal that lets multiple developers share the same shell session with permissions and audit logs.",
    tags: ["React", "WebSocket", "DevOps"],
    ownerId: "u1",
    owner: mockUsers[0],
    createdAt: "2026-05-09T14:30:00Z",
    updatedAt: "2026-05-09T14:30:00Z",
  },
  {
    id: "idea-3",
    title: "API Rate Limiter Library",
    description: "A lightweight, Redis-backed rate limiting library for Express and Fastify with sliding window algorithm.",
    tags: ["Node.js", "Redis", "Performance"],
    ownerId: "u2",
    owner: mockUsers[1],
    createdAt: "2026-05-08T09:15:00Z",
    updatedAt: "2026-05-08T09:15:00Z",
  },
];

export const mockPRDs: PRD[] = [
  {
    id: "prd-1",
    ideaId: "idea-1",
    title: "AI-Powered Code Review Bot — PRD",
    sections: [
      {
        id: "s1",
        heading: "Overview",
        content: "A GitHub bot that leverages Large Language Models to provide contextual code review suggestions. The bot analyzes pull requests against team coding standards, past review patterns, and best practices to generate actionable feedback.",
      },
      {
        id: "s2",
        heading: "Goals & Objectives",
        content: "• Reduce code review turnaround time by 40%\n• Standardize review quality across the team\n• Catch common bugs and anti-patterns automatically\n• Learn from historical review data to improve suggestions over time",
      },
      {
        id: "s3",
        heading: "Technical Architecture",
        content: "Frontend: React dashboard for configuration\nBackend: Node.js/Express API\nAI Layer: OpenAI GPT-4 + fine-tuned models\nIntegration: GitHub Apps API with webhooks\nDatabase: PostgreSQL for review history, Redis for caching",
      },
      {
        id: "s4",
        heading: "User Stories",
        content: "As a developer, I want automated review comments so that I can fix issues before human review.\nAs a team lead, I want custom rule configuration so that the bot enforces our specific standards.\nAs a reviewer, I want the bot to highlight security issues so that nothing slips through.",
      },
    ],
    ownerId: "u1",
    owner: mockUsers[0],
    editors: ["sarah_dev", "backend_king"],
    fingerprint: "A7B3C9D2",
    createdAt: "2026-05-10T12:00:00Z",
    updatedAt: "2026-05-11T08:30:00Z",
  },
  {
    id: "prd-2",
    ideaId: "idea-2",
    title: "Real-time Collaborative Terminal — PRD",
    sections: [
      {
        id: "s1",
        heading: "Overview",
        content: "A browser-based terminal emulator that enables real-time collaborative shell sessions with fine-grained permission controls.",
      },
      {
        id: "s2",
        heading: "Core Features",
        content: "• Multi-user shell sharing with role-based access\n• Session recording and playback\n• Audit logs for compliance\n• SSH bridge for remote server access",
      },
    ],
    ownerId: "u1",
    owner: mockUsers[0],
    editors: ["sarah_dev"],
    fingerprint: "E4F8A1B9",
    createdAt: "2026-05-09T15:00:00Z",
    updatedAt: "2026-05-09T15:00:00Z",
  },
];

export const mockScantyNotes: ScantyNote[] = [
  {
    id: "sn-1",
    prdId: "prd-3",
    title: "Micro-SaaS Boilerplate",
    summary: "A Next.js starter kit for indie hackers with auth, payments, and email already wired up. Built for speed and clean architecture.",
    owner: mockUsers[1],
    tags: ["Next.js", "SaaS", "Stripe"],
    createdAt: "2026-05-08T09:00:00Z",
  },
  {
    id: "sn-2",
    prdId: "prd-4",
    title: "Design System Generator",
    summary: "A CLI tool that scans your Figma files and generates a Tailwind config + component library automatically.",
    owner: mockUsers[2],
    tags: ["Design", "CLI", "Figma"],
    createdAt: "2026-05-07T16:00:00Z",
  },
  {
    id: "sn-3",
    prdId: "prd-5",
    title: "API Rate Limiter Library",
    summary: "A lightweight, Redis-backed rate limiting library for Express and Fastify with sliding window algorithm and distributed support.",
    owner: mockUsers[1],
    tags: ["Node.js", "Redis", "Performance"],
    createdAt: "2026-05-05T14:00:00Z",
  },
];

export const mockDiffs: DiffItem[] = [
  {
    sectionId: "s1",
    heading: "Overview",
    original: "A GitHub bot that leverages Large Language Models to provide contextual code review suggestions. The bot analyzes pull requests against team coding standards, past review patterns, and best practices to generate actionable feedback.",
    modified: "A GitHub bot and VS Code extension that leverages Large Language Models to provide contextual code review suggestions. The bot analyzes pull requests against team coding standards, past review patterns, security vulnerabilities, and best practices to generate actionable feedback with severity ratings.",
    type: "modified",
  },
  {
    sectionId: "s3",
    heading: "Technical Architecture",
    original: "",
    modified: "Frontend: React dashboard + VS Code extension\nBackend: Node.js/Express API with GraphQL\nAI Layer: OpenAI GPT-4 + fine-tuned models + custom security scanner\nIntegration: GitHub Apps API with webhooks + GitLab support\nDatabase: PostgreSQL for review history, Redis for caching, ClickHouse for analytics",
    type: "added",
  },
  {
    sectionId: "s5",
    heading: "Deprecated: Manual Review Checklist",
    original: "• Check for console.log statements\n• Verify error handling\n• Review test coverage\n• Check for SQL injection risks",
    modified: "",
    type: "removed",
  },
];

export const mockBranches: Branch[] = [
  {
    id: "branch-1",
    prdId: "prd-1",
    sections: [
      {
        id: "s1",
        heading: "Overview",
        content: "A GitHub bot and VS Code extension that leverages Large Language Models...",
      },
      {
        id: "s3",
        heading: "Technical Architecture",
        content: "Frontend: React dashboard + VS Code extension...",
      },
    ],
    editors: ["sarah_dev"],
    status: "pending",
    createdAt: "2026-05-11T06:00:00Z",
    updatedAt: "2026-05-11T06:00:00Z",
  },
];