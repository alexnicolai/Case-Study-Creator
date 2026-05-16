import JSZip from "jszip";

import { imagesForExport } from "@/lib/images";
import { buildMarkdown } from "@/lib/markdown";
import { slugify } from "@/lib/slugify";
import type { CaseStudyProject } from "@/lib/schema";

function triggerDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/**
 * Bundles `case-study.md` plus an `assets/` folder of images into a zip and
 * triggers a browser download. Returns the zip file name.
 */
export async function exportMarkdownZip(
  project: CaseStudyProject,
): Promise<string> {
  const zip = new JSZip();
  const slug = slugify(project.meta.title, "case-study");

  zip.file("case-study.md", buildMarkdown(project));

  const exportImages = imagesForExport(project.images);
  if (exportImages.length > 0) {
    const assets = zip.folder("assets");
    for (const image of exportImages) {
      assets?.file(image.exportName, image.file);
    }
  }

  const blob = await zip.generateAsync({ type: "blob" });
  const fileName = `case-study-${slug}.zip`;
  triggerDownload(blob, fileName);
  return fileName;
}
