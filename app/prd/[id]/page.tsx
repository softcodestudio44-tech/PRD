import PRDViewer from "@/components/prd/PRDViewer";
import { notFound } from "next/navigation";

const mockPRD = {
  id: "prd-1",
  ideaId: "1",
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
  owner: { id: "u1", username: "isaiah", email: "isaiah@example.com" },
  editors: ["sarah_dev", "backend_king"],
  fingerprint: "A7B3C9D2",
  createdAt: "2026-05-10T12:00:00Z",
  updatedAt: "2026-05-11T08:30:00Z",
};

export default async function PRDPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const permission = "owner";
  const hasPendingBranch = true;

  if (!mockPRD) return notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PRDViewer prd={mockPRD} permission={permission} hasPendingBranch={hasPendingBranch} />
    </div>
  );
}