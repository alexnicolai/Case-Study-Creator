import { slugify } from "@/lib/slugify";
import type { CaseStudyImage, ImageSection } from "@/lib/schema";

export const ACCEPTED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
];

/** Soft cap — larger images trigger a warning, not a rejection. */
export const LARGE_IMAGE_BYTES = 5 * 1024 * 1024;

export type FileCheck =
  | { ok: true; warning?: string }
  | { ok: false; error: string };

export function checkImageFile(file: File): FileCheck {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return {
      ok: false,
      error: `"${file.name}" is not a supported image type (PNG, JPG, WebP, or GIF).`,
    };
  }
  if (file.size > LARGE_IMAGE_BYTES) {
    return {
      ok: true,
      warning: `"${file.name}" is large (${formatBytes(file.size)}). Consider compressing it before export.`,
    };
  }
  return { ok: true };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function extensionFor(file: File): string {
  const fromType: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
  };
  if (fromType[file.type]) return fromType[file.type];
  const dot = file.name.lastIndexOf(".");
  return dot >= 0 ? file.name.slice(dot + 1).toLowerCase() : "png";
}

let idCounter = 0;

/** Builds a CaseStudyImage from an uploaded file, with sensible defaults. */
export function createImage(
  file: File,
  section: ImageSection,
  order: number,
): CaseStudyImage {
  idCounter += 1;
  const baseName = file.name.replace(/\.[^.]+$/, "");
  return {
    id: `img-${Date.now()}-${idCounter}`,
    sourceName: file.name,
    fileName: `${slugify(baseName, "image")}.${extensionFor(file)}`,
    mimeType: file.type,
    objectUrl: URL.createObjectURL(file),
    file,
    title: baseName,
    alt: "",
    section,
    captionNotes: "",
    generatedCaption: "",
    order,
  };
}

/**
 * Returns images sorted for export, each with a stable, zero-padded asset file
 * name derived from its title, e.g. `01-hero.png`, `02-wireframe.jpg`.
 */
export function imagesForExport(
  images: CaseStudyImage[],
): Array<CaseStudyImage & { exportName: string }> {
  const sorted = [...images].sort((a, b) => a.order - b.order);
  return sorted.map((image, index) => {
    const dot = image.fileName.lastIndexOf(".");
    const ext = dot >= 0 ? image.fileName.slice(dot + 1) : "png";
    const base = slugify(image.title || image.sourceName, "image");
    const num = String(index + 1).padStart(2, "0");
    return { ...image, exportName: `${num}-${base}.${ext}` };
  });
}
