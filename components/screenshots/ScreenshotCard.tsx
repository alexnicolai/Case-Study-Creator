"use client";

import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { IMAGE_SECTIONS, type CaseStudyImage } from "@/lib/schema";
import { useWorkspace } from "@/lib/state";

export const IMAGE_SECTION_LABELS: Record<
  (typeof IMAGE_SECTIONS)[number],
  string
> = {
  overview: "Overview",
  challenge: "The challenge",
  discovery: "Discovery",
  process: "Process",
  finalDesign: "Final design",
  impact: "Impact",
};

const selectClass =
  "border-input flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]";

export function ScreenshotCard({
  image,
  isFirst,
  isLast,
}: {
  image: CaseStudyImage;
  isFirst: boolean;
  isLast: boolean;
}) {
  const { dispatch } = useWorkspace();

  const update = (patch: Partial<CaseStudyImage>) =>
    dispatch({ type: "UPDATE_IMAGE", id: image.id, patch });

  return (
    <div className="grid gap-4 rounded-lg border p-4 sm:grid-cols-[160px_1fr]">
      <div className="space-y-2">
        <div className="bg-muted relative aspect-[4/3] overflow-hidden rounded-md border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.objectUrl}
            alt={image.alt || image.title}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-7"
            disabled={isFirst}
            onClick={() =>
              dispatch({ type: "REORDER_IMAGE", id: image.id, direction: "up" })
            }
            aria-label="Move image earlier"
          >
            <ChevronUp className="size-3.5" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-7"
            disabled={isLast}
            onClick={() =>
              dispatch({
                type: "REORDER_IMAGE",
                id: image.id,
                direction: "down",
              })
            }
            aria-label="Move image later"
          >
            <ChevronDown className="size-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive size-7"
            onClick={() => dispatch({ type: "REMOVE_IMAGE", id: image.id })}
            aria-label="Remove image"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor={`${image.id}-title`} className="mb-1.5">
            Display title
          </Label>
          <Input
            id={`${image.id}-title`}
            value={image.title}
            placeholder="Final onboarding screen"
            onChange={(e) => update({ title: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor={`${image.id}-section`} className="mb-1.5">
            Related section
          </Label>
          <select
            id={`${image.id}-section`}
            className={cn(selectClass)}
            value={image.section}
            onChange={(e) =>
              update({ section: e.target.value as CaseStudyImage["section"] })
            }
          >
            {IMAGE_SECTIONS.map((s) => (
              <option key={s} value={s}>
                {IMAGE_SECTION_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor={`${image.id}-alt`} className="mb-1.5">
            Alt text
          </Label>
          <Input
            id={`${image.id}-alt`}
            value={image.alt}
            placeholder="Describe the image for accessibility"
            onChange={(e) => update({ alt: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={`${image.id}-notes`} className="mb-1.5">
            Why does this artifact matter?
          </Label>
          <Textarea
            id={`${image.id}-notes`}
            rows={2}
            value={image.captionNotes}
            placeholder="What it shows, what changed, or why a reader should care — this becomes the caption."
            onChange={(e) => update({ captionNotes: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
