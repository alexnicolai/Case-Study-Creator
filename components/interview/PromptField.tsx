"use client";

import * as React from "react";
import { HelpCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { PromptDef } from "@/lib/prompts";
import type { SectionKey } from "@/lib/schema";
import { useWorkspace } from "@/lib/state";

export function PromptField({
  section,
  prompt,
}: {
  section: SectionKey;
  prompt: PromptDef;
}) {
  const { state, dispatch } = useWorkspace();
  const [showHelp, setShowHelp] = React.useState(false);

  const current =
    state.project.answers[section].find((q) => q.promptId === prompt.id)
      ?.answer ?? "";

  return (
    <div className="space-y-2">
      <div className="flex items-start justify-between gap-3">
        <Label htmlFor={prompt.id} className="block leading-snug">
          {prompt.label}
        </Label>
        {prompt.optional ? (
          <Badge variant="outline" className="shrink-0">
            Optional
          </Badge>
        ) : null}
      </div>
      <p className="text-muted-foreground text-sm">{prompt.helper}</p>
      <Textarea
        id={prompt.id}
        value={current}
        rows={4}
        placeholder="Type your answer in your own words…"
        onChange={(e) =>
          dispatch({
            type: "SET_ANSWER",
            section,
            promptId: prompt.id,
            prompt: prompt.label,
            answer: e.target.value,
          })
        }
      />
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground h-7 px-2"
          onClick={() => setShowHelp((v) => !v)}
        >
          <HelpCircle className="size-3.5" />
          I&apos;m not sure
        </Button>
      </div>
      {showHelp ? (
        <p className="bg-muted text-muted-foreground rounded-md px-3 py-2 text-sm">
          Don&apos;t aim for polish — just talk it through. Write a few rough
          sentences as if you were explaining it to a colleague. You can refine
          the wording later, and {prompt.optional ? "this prompt is optional" : "you can come back to it"}.
        </p>
      ) : null}
    </div>
  );
}
