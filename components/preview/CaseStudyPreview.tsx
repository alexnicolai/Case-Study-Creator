"use client";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GENERATED_KEYS } from "@/lib/schema";
import { useWorkspace } from "@/lib/state";
import { EditableSection } from "@/components/preview/EditableSection";

export function CaseStudyPreview() {
  const { state, dispatch } = useWorkspace();
  const { meta, generated } = state.project;

  const metaRows: Array<[string, string | undefined]> = [
    ["Role", meta.role],
    ["Company", meta.company],
    ["Project type", meta.projectType],
    ["Timeline", meta.dateRange],
    ["Team", meta.team],
    ["Platforms", meta.platforms],
    ["Tools", meta.tools],
  ];
  const presentMeta = metaRows.filter(([, v]) => v && v.trim());

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => dispatch({ type: "SET_PHASE", phase: "interview" })}
        >
          <ArrowLeft className="size-3.5" />
          Back to interview
        </Button>
        <p className="text-muted-foreground text-sm">
          Edit any section inline — changes flow into both exports.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {meta.title.trim() || "Untitled case study"}
            </h1>
            {meta.subtitle?.trim() ? (
              <p className="text-muted-foreground mt-1">{meta.subtitle}</p>
            ) : null}
          </div>

          {presentMeta.length > 0 ? (
            <>
              <Separator />
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
                {presentMeta.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground text-xs font-medium">
                      {label}
                    </dt>
                    <dd className="text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}

          {generated.summary?.trim() ? (
            <>
              <Separator />
              <p className="text-muted-foreground border-l-2 pl-3 text-sm italic">
                {generated.summary}
              </p>
            </>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-8">
          {GENERATED_KEYS.map((key, index) => (
            <div key={key} className="space-y-8">
              {index > 0 ? <Separator /> : null}
              <EditableSection genKey={key} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
