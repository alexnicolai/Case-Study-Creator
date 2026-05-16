"use client";

import * as React from "react";
import { ImagePlus, UploadCloud } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { checkImageFile, createImage } from "@/lib/images";
import type { CaseStudyImage } from "@/lib/schema";
import { useWorkspace } from "@/lib/state";
import { ScreenshotCard } from "@/components/screenshots/ScreenshotCard";

export function ScreenshotStep() {
  const { state, dispatch } = useWorkspace();
  const { images } = state.project;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);

  const handleFiles = (files: FileList | File[]) => {
    const accepted: CaseStudyImage[] = [];
    let order = state.project.images.length;
    for (const file of Array.from(files)) {
      const check = checkImageFile(file);
      if (!check.ok) {
        toast.error(check.error);
        continue;
      }
      if (check.warning) toast.warning(check.warning);
      accepted.push(createImage(file, "overview", order));
      order += 1;
    }
    if (accepted.length > 0) {
      dispatch({ type: "ADD_IMAGES", images: accepted });
      toast.success(
        `Added ${accepted.length} ${accepted.length === 1 ? "image" : "images"}.`,
      );
    }
  };

  const sorted = [...images].sort((a, b) => a.order - b.order);

  const sectionBounds = (image: CaseStudyImage) => {
    const siblings = sorted.filter((img) => img.section === image.section);
    return {
      isFirst: siblings[0]?.id === image.id,
      isLast: siblings[siblings.length - 1]?.id === image.id,
    };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Screenshots</CardTitle>
        <p className="text-muted-foreground text-sm">
          Optional. Upload artifacts and assign each one a section. Telling us
          why an image matters produces a better caption. You can also skip this
          and export a text-only case study.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors",
            dragging
              ? "border-primary bg-accent"
              : "border-border hover:bg-accent/50",
          )}
        >
          <UploadCloud className="text-muted-foreground size-7" />
          <p className="text-sm font-medium">
            Drag &amp; drop screenshots, or click to browse
          </p>
          <p className="text-muted-foreground text-xs">
            PNG, JPG, WebP, or GIF — large files trigger a compression hint.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>

        {sorted.length === 0 ? (
          <div className="text-muted-foreground flex flex-col items-center gap-1 py-6 text-center text-sm">
            <ImagePlus className="size-5" />
            No screenshots yet — that&apos;s fine, they&apos;re optional.
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-muted-foreground text-sm">
              {sorted.length} {sorted.length === 1 ? "image" : "images"} added.
            </p>
            {sorted.map((image) => {
              const { isFirst, isLast } = sectionBounds(image);
              return (
                <ScreenshotCard
                  key={image.id}
                  image={image}
                  isFirst={isFirst}
                  isLast={isLast}
                />
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
