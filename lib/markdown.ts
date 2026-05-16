import { imagesForExport } from "@/lib/images";
import {
  GENERATED_KEYS,
  GENERATED_LABELS,
  type CaseStudyImage,
  type CaseStudyProject,
  type GeneratedKey,
} from "@/lib/schema";
import { synthesizeCaption } from "@/lib/synthesize";

/** Image-bearing generated sections keyed by the section tag on each image. */
const IMAGE_SECTION_FOR_KEY: Partial<Record<GeneratedKey, string>> = {
  overview: "overview",
  challenge: "challenge",
  discovery: "discovery",
  process: "process",
  finalDesign: "finalDesign",
  impact: "impact",
};

function yamlValue(value: string): string {
  return `"${value.replace(/"/g, '\\"')}"`;
}

function buildFrontmatter(project: CaseStudyProject): string {
  const { meta } = project;
  const lines: string[] = ["---"];
  lines.push(`title: ${yamlValue(meta.title.trim() || "Untitled case study")}`);
  if (meta.subtitle?.trim())
    lines.push(`subtitle: ${yamlValue(meta.subtitle.trim())}`);
  if (meta.role?.trim()) lines.push(`role: ${yamlValue(meta.role.trim())}`);
  if (meta.company?.trim())
    lines.push(`company: ${yamlValue(meta.company.trim())}`);
  lines.push(`date: ${yamlValue(new Date().toISOString().slice(0, 10))}`);
  lines.push("---");
  return lines.join("\n");
}

function buildMetaBlock(project: CaseStudyProject): string {
  const { meta } = project;
  const rows: Array<[string, string | undefined]> = [
    ["Role", meta.role],
    ["Company / client", meta.company],
    ["Project type", meta.projectType],
    ["Timeline", meta.dateRange],
    ["Team", meta.team],
    ["Platforms", meta.platforms],
    ["Tools", meta.tools],
  ];
  const present = rows.filter(([, v]) => v && v.trim().length > 0);
  if (present.length === 0) return "";
  return present
    .map(([label, v]) => `**${label}:** ${v!.trim()}  `)
    .join("\n");
}

function imageMarkdown(
  image: CaseStudyImage & { exportName: string },
): string {
  const caption = image.generatedCaption.trim() || synthesizeCaption(image);
  const alt = image.alt.trim() || image.title.trim() || "Project image";
  const lines = [`![${alt}](./assets/${image.exportName})`];
  if (caption) lines.push(`*${caption}*`);
  return lines.join("\n");
}

/** Renders the full `case-study.md` document for a project. */
export function buildMarkdown(project: CaseStudyProject): string {
  const exportImages = imagesForExport(project.images);
  const blocks: string[] = [];

  blocks.push(buildFrontmatter(project));

  const title = project.meta.title.trim() || "Untitled case study";
  let header = `# ${title}`;
  if (project.meta.subtitle?.trim()) {
    header += `\n\n*${project.meta.subtitle.trim()}*`;
  }
  blocks.push(header);

  const metaBlock = buildMetaBlock(project);
  if (metaBlock) blocks.push(metaBlock);

  if (project.generated.summary?.trim()) {
    blocks.push(`> ${project.generated.summary.trim()}`);
  }

  for (const key of GENERATED_KEYS) {
    const body = project.generated[key]?.trim() ?? "";
    const sectionTag = IMAGE_SECTION_FOR_KEY[key];
    const sectionImages = sectionTag
      ? exportImages.filter((img) => img.section === sectionTag)
      : [];
    if (!body && sectionImages.length === 0) continue;

    const parts: string[] = [`## ${GENERATED_LABELS[key]}`];
    if (body) parts.push(body);
    for (const image of sectionImages) parts.push(imageMarkdown(image));
    blocks.push(parts.join("\n\n"));
  }

  return `${blocks.join("\n\n")}\n`;
}
