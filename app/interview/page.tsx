"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { INTERVIEW_SECTIONS, STEP_COUNT } from "@/lib/prompts";
import { hasEnoughToGenerate } from "@/lib/synthesize";
import { WorkspaceProvider, useWorkspace } from "@/lib/state";
import { Stepper } from "@/components/interview/Stepper";
import { ProjectBasicsStep } from "@/components/interview/ProjectBasicsStep";
import { SectionStep } from "@/components/interview/SectionStep";
import { ScreenshotStep } from "@/components/screenshots/ScreenshotStep";
import { CaseStudyPreview } from "@/components/preview/CaseStudyPreview";
import { ExportBar } from "@/components/export/ExportBar";
import { PrintLayout } from "@/components/print/PrintLayout";

function StepContent({ step }: { step: number }) {
  if (step === 0) return <ProjectBasicsStep />;
  if (step === STEP_COUNT - 1) return <ScreenshotStep />;
  return <SectionStep section={INTERVIEW_SECTIONS[step - 1]} />;
}

function Workspace() {
  const { state, dispatch } = useWorkspace();
  const { step, phase, project } = state;
  const [generating, setGenerating] = React.useState(false);
  const isLastStep = step === STEP_COUNT - 1;

  const goTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const handleGenerate = () => {
    if (!hasEnoughToGenerate(project)) {
      toast.error("Answer at least one interview prompt before generating.");
      return;
    }
    setGenerating(true);
    // Brief synthetic delay so the generation feels deliberate.
    setTimeout(() => {
      dispatch({ type: "GENERATE" });
      setGenerating(false);
      goTop();
    }, 600);
  };

  return (
    <>
      <main className="screen-only mx-auto w-full max-w-3xl flex-1 px-6 py-8">
        {phase === "interview" ? (
          <div className="space-y-6">
            <Stepper />
            <StepContent step={step} />
            <div className="flex items-center justify-between gap-3">
              <Button
                variant="outline"
                disabled={step === 0}
                onClick={() => {
                  dispatch({ type: "SET_STEP", step: step - 1 });
                  goTop();
                }}
              >
                <ArrowLeft />
                Back
              </Button>
              {isLastStep ? (
                <Button onClick={handleGenerate} disabled={generating}>
                  {generating ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Sparkles />
                  )}
                  {generating ? "Generating…" : "Generate case study"}
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    dispatch({ type: "SET_STEP", step: step + 1 });
                    goTop();
                  }}
                >
                  Next
                  <ArrowRight />
                </Button>
              )}
            </div>
            <p className="text-muted-foreground text-center text-xs">
              You can generate the draft at any time and keep editing
              afterwards.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <CaseStudyPreview />
            <ExportBar />
          </div>
        )}
      </main>
      <PrintLayout />
    </>
  );
}

export default function InterviewPage() {
  return (
    <WorkspaceProvider>
      <div className="screen-only border-b">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-3">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            Case Study Interviewer
          </Link>
          <span className="text-muted-foreground text-xs">
            Session-only · nothing is saved
          </span>
        </div>
      </div>
      <Workspace />
    </WorkspaceProvider>
  );
}
