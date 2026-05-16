import { getPromptDef, INTERVIEW_SECTIONS } from "@/lib/prompts";
import {
  GENERATED_KEYS,
  type CaseStudyImage,
  type CaseStudyProject,
  type GeneratedContent,
  type GeneratedKey,
  type ProjectMeta,
  type QAItem,
} from "@/lib/schema";

/** Splits an answer into trimmed paragraphs with terminal punctuation. */
function normalizeAnswer(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((para) => para.replace(/[ \t]+/g, " ").replace(/\n/g, " ").trim())
    .filter((para) => para.length > 0)
    .map((para) => (/[.!?:)"']$/.test(para) ? para : `${para}.`));
}

function answeredItems(items: QAItem[]): QAItem[] {
  return items.filter((item) => item.answer.trim().length > 0);
}

function paragraphsFrom(items: QAItem[]): string[] {
  return answeredItems(items).flatMap((item) => normalizeAnswer(item.answer));
}

/** Indefinite article matching the following word's leading sound. */
function article(word: string): string {
  return /^[aeiou]/i.test(word.trim()) ? "an" : "a";
}

/** A single lead sentence describing the project, drawn from metadata. */
function overviewLeadSentence(meta: ProjectMeta): string {
  const title = meta.title.trim();
  if (!title) return "";
  const parts: string[] = [];
  if (meta.projectType?.trim()) {
    const type = meta.projectType.trim().toLowerCase();
    parts.push(`${article(type)} ${type} project`);
  }
  if (meta.company?.trim()) {
    parts.push(`${parts.length ? "at" : "a project at"} ${meta.company.trim()}`);
  }
  if (meta.role?.trim()) {
    parts.push(`where I worked as ${meta.role.trim()}`);
  }
  if (parts.length === 0) return "";
  return `${title} was ${parts.join(" ")}.`;
}

/** Builds the text for one generated section from the raw interview answers. */
export function synthesizeSection(
  key: GeneratedKey,
  project: CaseStudyProject,
): string {
  const { answers, meta } = project;

  if (key === "overview") {
    const lead = overviewLeadSentence(meta);
    const body = paragraphsFrom(answers.context);
    return [lead, ...body].filter(Boolean).join("\n\n");
  }

  if (key === "impact" || key === "learnings") {
    const items = answeredItems(answers.impact).filter((item) => {
      const def = getPromptDef(item.promptId);
      const bucket = def?.bucket ?? "impact";
      return bucket === key;
    });
    return paragraphsFrom(items).join("\n\n");
  }

  const sourceKey =
    key === "challenge"
      ? "challenge"
      : key === "discovery"
        ? "discovery"
        : key === "process"
          ? "process"
          : "solution"; // finalDesign
  return paragraphsFrom(answers[sourceKey]).join("\n\n");
}

/** A short one-line summary, used for previews and frontmatter. */
function synthesizeSummary(
  meta: ProjectMeta,
  generated: GeneratedContent,
): string {
  if (meta.subtitle?.trim()) return meta.subtitle.trim();
  const overview = generated.overview ?? "";
  const firstSentence = overview.split(/(?<=[.!?])\s/)[0]?.trim();
  return firstSentence || meta.title.trim();
}

/** Derives an image caption from its notes, falling back to its title. */
export function synthesizeCaption(image: CaseStudyImage): string {
  const notes = image.captionNotes.trim();
  if (notes) {
    const normalized = normalizeAnswer(notes).join(" ");
    return normalized || image.title.trim();
  }
  return image.title.trim();
}

/** Runs the full template synthesis pass over a project. */
export function synthesizeAll(project: CaseStudyProject): GeneratedContent {
  const generated: GeneratedContent = {};
  for (const key of GENERATED_KEYS) {
    generated[key] = synthesizeSection(key, project);
  }
  generated.summary = synthesizeSummary(project.meta, generated);
  return generated;
}

/** True when the interview has enough answered prompts to generate. */
export function hasEnoughToGenerate(project: CaseStudyProject): boolean {
  return INTERVIEW_SECTIONS.some(
    (section) => answeredItems(project.answers[section.key]).length > 0,
  );
}
