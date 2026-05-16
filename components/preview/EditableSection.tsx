"use client";

import { ChevronDown, ChevronUp, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  GENERATED_LABELS,
  IMAGE_BEARING_KEYS,
  type GeneratedKey,
} from "@/lib/schema";
import { useWorkspace } from "@/lib/state";

export function EditableSection({ genKey }: { genKey: GeneratedKey }) {
  const { state, dispatch } = useWorkspace();
  const text = state.project.generated[genKey] ?? "";

  const sectionImages = IMAGE_BEARING_KEYS.includes(genKey)
    ? [...state.project.images]
        .filter((img) => img.section === genKey)
        .sort((a, b) => a.order - b.order)
    : [];

  const isEmpty = !text.trim() && sectionImages.length === 0;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          {GENERATED_LABELS[genKey]}
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => dispatch({ type: "REGENERATE_SECTION", key: genKey })}
        >
          <RefreshCw className="size-3.5" />
          Regenerate
        </Button>
      </div>

      <Textarea
        value={text}
        rows={Math.max(3, Math.min(14, text.split("\n").length + 2))}
        placeholder={
          isEmpty
            ? "No content yet — add answers in the interview, or write directly here."
            : undefined
        }
        onChange={(e) =>
          dispatch({
            type: "EDIT_GENERATED",
            key: genKey,
            value: e.target.value,
          })
        }
      />

      {sectionImages.map((image, index) => (
        <div
          key={image.id}
          className="grid gap-3 rounded-lg border p-3 sm:grid-cols-[140px_1fr]"
        >
          <div className="bg-muted aspect-[4/3] overflow-hidden rounded-md border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.objectUrl}
              alt={image.alt || image.title}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="space-y-2">
            <p className="text-muted-foreground text-xs font-medium">
              Caption
            </p>
            <Input
              value={image.generatedCaption}
              placeholder="Caption shown beneath the image"
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_IMAGE",
                  id: image.id,
                  patch: { generatedCaption: e.target.value },
                })
              }
            />
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-7"
                disabled={index === 0}
                onClick={() =>
                  dispatch({
                    type: "REORDER_IMAGE",
                    id: image.id,
                    direction: "up",
                  })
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
                disabled={index === sectionImages.length - 1}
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
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
