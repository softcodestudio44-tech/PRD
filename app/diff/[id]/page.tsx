import DiffReview from "@/components/collab/DiffReview";

const mockDiffs = [
  {
    sectionId: "s1",
    heading: "Overview",
    original: "A GitHub bot that leverages Large Language Models to provide contextual code review suggestions. The bot analyzes pull requests against team coding standards, past review patterns, and best practices to generate actionable feedback.",
    modified: "A GitHub bot and VS Code extension that leverages Large Language Models to provide contextual code review suggestions. The bot analyzes pull requests against team coding standards, past review patterns, security vulnerabilities, and best practices to generate actionable feedback with severity ratings.",
    type: "modified" as const,
  },
  {
    sectionId: "s3",
    heading: "Technical Architecture",
    original: "",
    modified: "Frontend: React dashboard + VS Code extension\nBackend: Node.js/Express API with GraphQL\nAI Layer: OpenAI GPT-4 + fine-tuned models + custom security scanner\nIntegration: GitHub Apps API with webhooks + GitLab support\nDatabase: PostgreSQL for review history, Redis for caching, ClickHouse for analytics",
    type: "added" as const,
  },
  {
    sectionId: "s5",
    heading: "Deprecated: Manual Review Checklist",
    original: "• Check for console.log statements\n• Verify error handling\n• Review test coverage\n• Check for SQL injection risks",
    modified: "",
    type: "removed" as const,
  },
];

export default async function DiffPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Review Branch Changes</h1>
        <p className="text-textMuted">Compare the original PRD with the proposed branch changes</p>
      </div>
      <DiffReview prdId={id} diffs={mockDiffs} />
    </div>
  );
}