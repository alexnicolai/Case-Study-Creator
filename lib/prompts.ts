import type { GeneratedKey, SectionKey } from "@/lib/schema";

export type PromptDef = {
  id: string;
  label: string;
  /** Helper / example text shown under the prompt. */
  helper: string;
  optional?: boolean;
  /**
   * For sections that feed more than one generated section (Impact feeds both
   * "impact" and "learnings"), routes the answer to the right bucket.
   */
  bucket?: GeneratedKey;
};

export type MetaFieldDef = {
  id:
    | "title"
    | "subtitle"
    | "company"
    | "projectType"
    | "dateRange"
    | "role"
    | "team"
    | "platforms"
    | "tools";
  label: string;
  placeholder: string;
  required?: boolean;
  helper?: string;
};

export const META_FIELDS: MetaFieldDef[] = [
  {
    id: "title",
    label: "Project title",
    placeholder: "Redesigning onboarding for higher activation",
    required: true,
  },
  {
    id: "subtitle",
    label: "Subtitle",
    placeholder: "A mobile UX case study",
  },
  {
    id: "company",
    label: "Company / client",
    placeholder: "Acme Inc.",
  },
  {
    id: "projectType",
    label: "Project type",
    placeholder: "End-to-end product design",
  },
  {
    id: "dateRange",
    label: "Dates / duration",
    placeholder: "Jan–Apr 2026 (4 months)",
  },
  {
    id: "role",
    label: "Your role",
    placeholder: "Lead Product Designer",
  },
  {
    id: "team",
    label: "Team",
    placeholder: "1 PM, 2 engineers, 1 researcher",
  },
  {
    id: "platforms",
    label: "Platforms",
    placeholder: "iOS, Android",
    helper: "Comma-separated",
  },
  {
    id: "tools",
    label: "Tools used",
    placeholder: "Figma, Maze, Notion",
    helper: "Comma-separated",
  },
];

export type InterviewSectionDef = {
  key: SectionKey;
  title: string;
  blurb: string;
  prompts: PromptDef[];
};

export const INTERVIEW_SECTIONS: InterviewSectionDef[] = [
  {
    key: "context",
    title: "Problem & context",
    blurb: "Set the scene — what this project was and why it mattered.",
    prompts: [
      {
        id: "context.one_sentence",
        label: "What was this project, in one sentence?",
        helper: "A plain-language summary a stranger would understand.",
      },
      {
        id: "context.audience",
        label: "Who was this project for, and who was affected?",
        helper: "Users, customers, internal teams — whoever felt the problem.",
      },
      {
        id: "context.why_mattered",
        label: "Why did it matter to the business or to users?",
        helper: "What was at stake if nothing changed?",
      },
      {
        id: "context.constraints",
        label: "What constraints, deadlines, or technical realities shaped the work?",
        helper: "Timeline, budget, platform limits, existing systems.",
        optional: true,
      },
    ],
  },
  {
    key: "challenge",
    title: "The challenge",
    blurb: "Define the core problem you set out to solve.",
    prompts: [
      {
        id: "challenge.problem",
        label: "What problem were you trying to solve?",
        helper: "Be specific about the pain, not the solution.",
      },
      {
        id: "challenge.status_quo",
        label: "What made the status quo not good enough?",
        helper: "What was happening before, and why was it a problem?",
        optional: true,
      },
      {
        id: "challenge.success",
        label: "What would success have looked like at the start?",
        helper: "The outcome you were aiming for.",
        optional: true,
      },
    ],
  },
  {
    key: "discovery",
    title: "Discovery & framing",
    blurb: "How you learned about the problem and shaped your direction.",
    prompts: [
      {
        id: "discovery.learned",
        label:
          "How did you learn about the problem? What research, audit, or feedback informed your direction?",
        helper: "Interviews, analytics, support tickets, heuristic audits.",
      },
      {
        id: "discovery.insight",
        label: "What did you learn that changed your thinking?",
        helper: "An insight or surprise that redirected the work.",
        optional: true,
      },
      {
        id: "discovery.ruled_out",
        label: "What alternatives did you rule out early, and why?",
        helper: "Directions you considered but didn't pursue.",
        optional: true,
      },
    ],
  },
  {
    key: "process",
    title: "Process & decisions",
    blurb: "Walk through how the work actually happened.",
    prompts: [
      {
        id: "process.walkthrough",
        label: "Walk through your process from rough idea to solution.",
        helper: "Sketches, flows, prototypes, testing — in sequence.",
      },
      {
        id: "process.decisions",
        label: "What were the biggest design or product decisions?",
        helper: "The forks in the road and what you chose.",
      },
      {
        id: "process.tradeoffs",
        label: "What tradeoffs did you make?",
        helper: "What you gave up to gain something else.",
        optional: true,
      },
      {
        id: "process.iteration",
        label: "Where did you iterate, change direction, or respond to feedback?",
        helper: "Moments the work visibly improved.",
        optional: true,
      },
    ],
  },
  {
    key: "solution",
    title: "Final solution",
    blurb: "Describe what you shipped and why it works.",
    prompts: [
      {
        id: "solution.what_it_does",
        label: "What did the final solution do?",
        helper: "Describe the experience as a user encounters it.",
      },
      {
        id: "solution.why_better",
        label: "Why was this solution better than the alternatives?",
        helper: "The reasoning that makes it the right answer.",
      },
      {
        id: "solution.highlights",
        label: "What would a recruiter or stakeholder notice first?",
        helper: "The pieces most worth showing visually.",
        optional: true,
      },
    ],
  },
  {
    key: "impact",
    title: "Impact & reflection",
    blurb: "What changed, and what you took away from the project.",
    prompts: [
      {
        id: "impact.outcome",
        label: "What changed after launch or delivery?",
        helper: "Concrete outcomes for users or the business.",
        bucket: "impact",
      },
      {
        id: "impact.signals",
        label:
          "What signals suggest the work was effective?",
        helper:
          "No metrics? Describe what people said or how behaviour changed — qualitative impact still counts.",
        bucket: "impact",
      },
      {
        id: "impact.learned",
        label: "What did you learn from this project?",
        helper: "Skills, insights, or perspective you gained.",
        bucket: "learnings",
      },
      {
        id: "impact.differently",
        label: "What would you do differently now?",
        helper: "Honest reflection reads as maturity.",
        optional: true,
        bucket: "learnings",
      },
    ],
  },
];

/** Ordered workspace steps: project basics, six sections, then screenshots. */
export const STEP_COUNT = 1 + INTERVIEW_SECTIONS.length + 1;

export function getPromptDef(promptId: string): PromptDef | undefined {
  for (const section of INTERVIEW_SECTIONS) {
    const found = section.prompts.find((p) => p.id === promptId);
    if (found) return found;
  }
  return undefined;
}
