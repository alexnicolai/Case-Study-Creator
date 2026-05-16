import { z } from "zod";

export const SECTION_KEYS = [
  "context",
  "challenge",
  "discovery",
  "process",
  "solution",
  "impact",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const GENERATED_KEYS = [
  "overview",
  "challenge",
  "discovery",
  "process",
  "finalDesign",
  "impact",
  "learnings",
] as const;

export type GeneratedKey = (typeof GENERATED_KEYS)[number];

/** Display headings for each generated section, used in preview and exports. */
export const GENERATED_LABELS: Record<GeneratedKey, string> = {
  overview: "Overview",
  challenge: "The challenge",
  discovery: "Discovery",
  process: "Process",
  finalDesign: "Final design",
  impact: "Impact",
  learnings: "Learnings",
};

/** The generated sections that can carry images, by matching image section tag. */
export const IMAGE_BEARING_KEYS: GeneratedKey[] = [
  "overview",
  "challenge",
  "discovery",
  "process",
  "finalDesign",
  "impact",
];

/** Sections an image can be attached to in the final case study. */
export const IMAGE_SECTIONS = [
  "overview",
  "challenge",
  "discovery",
  "process",
  "finalDesign",
  "impact",
] as const;

export type ImageSection = (typeof IMAGE_SECTIONS)[number];

export type QAItem = {
  promptId: string;
  prompt: string;
  answer: string;
};

export type ProjectMeta = {
  title: string;
  subtitle?: string;
  company?: string;
  projectType?: string;
  dateRange?: string;
  role?: string;
  team?: string;
  platforms?: string;
  tools?: string;
};

export type CaseStudyImage = {
  id: string;
  /** Original uploaded file name. */
  sourceName: string;
  /** Slugified, exported asset file name, e.g. 02-wireframe.png. */
  fileName: string;
  mimeType: string;
  /** Runtime-only object URL for previewing the file. Not exported. */
  objectUrl: string;
  /** Raw file kept in memory for zip export. Not serialized. */
  file: File;
  title: string;
  alt: string;
  section: ImageSection;
  captionNotes: string;
  generatedCaption: string;
  order: number;
};

export type GeneratedContent = Partial<Record<GeneratedKey, string>> & {
  summary?: string;
};

export type CaseStudyProject = {
  meta: ProjectMeta;
  answers: Record<SectionKey, QAItem[]>;
  images: CaseStudyImage[];
  generated: GeneratedContent;
};

export const projectMetaSchema = z.object({
  title: z.string().trim().min(1, "Project title is required"),
  subtitle: z.string().optional(),
  company: z.string().optional(),
  projectType: z.string().optional(),
  dateRange: z.string().optional(),
  role: z.string().optional(),
  team: z.string().optional(),
  platforms: z.string().optional(),
  tools: z.string().optional(),
});

export function createEmptyProject(): CaseStudyProject {
  return {
    meta: { title: "" },
    answers: {
      context: [],
      challenge: [],
      discovery: [],
      process: [],
      solution: [],
      impact: [],
    },
    images: [],
    generated: {},
  };
}

/** A case study is exportable once it has a title and at least some answers. */
export function isExportReady(project: CaseStudyProject): boolean {
  const titleOk = projectMetaSchema.safeParse(project.meta).success;
  const hasGenerated = Object.values(project.generated).some(
    (v) => typeof v === "string" && v.trim().length > 0,
  );
  return titleOk && hasGenerated;
}
