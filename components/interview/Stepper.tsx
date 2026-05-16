"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { INTERVIEW_SECTIONS, STEP_COUNT } from "@/lib/prompts";
import { Progress } from "@/components/ui/progress";
import { useWorkspace } from "@/lib/state";

export const STEP_LABELS: string[] = [
  "Project basics",
  ...INTERVIEW_SECTIONS.map((s) => s.title),
  "Screenshots",
];

export function Stepper() {
  const { state, dispatch } = useWorkspace();
  const { step } = state;
  const progress = Math.round(((step + 1) / STEP_COUNT) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">
          Step {step + 1} of {STEP_COUNT}
        </p>
        <p className="text-muted-foreground text-sm">{STEP_LABELS[step]}</p>
      </div>
      <Progress value={progress} />
      <ol className="flex flex-wrap gap-1.5">
        {STEP_LABELS.map((label, index) => {
          const done = index < step;
          const active = index === step;
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => dispatch({ type: "SET_STEP", step: index })}
                className={cn(
                  "flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                  active && "border-primary bg-primary text-primary-foreground",
                  done &&
                    "border-border bg-secondary text-secondary-foreground",
                  !active &&
                    !done &&
                    "border-border text-muted-foreground hover:bg-accent",
                )}
              >
                {done ? (
                  <Check className="size-3" />
                ) : (
                  <span className="tabular-nums">{index + 1}</span>
                )}
                <span className="hidden sm:inline">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
