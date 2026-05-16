"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { META_FIELDS } from "@/lib/prompts";
import { useWorkspace } from "@/lib/state";

export function ProjectBasicsStep() {
  const { state, dispatch } = useWorkspace();
  const { meta } = state.project;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project basics</CardTitle>
        <p className="text-muted-foreground text-sm">
          A few facts that frame the case study. Only the project title is
          required — fill in what you can.
        </p>
      </CardHeader>
      <CardContent className="grid gap-5 sm:grid-cols-2">
        {META_FIELDS.map((field) => (
          <div
            key={field.id}
            className={field.id === "title" ? "sm:col-span-2" : undefined}
          >
            <Label htmlFor={field.id} className="mb-1.5">
              {field.label}
              {field.required ? (
                <span className="text-destructive">*</span>
              ) : null}
            </Label>
            <Input
              id={field.id}
              value={meta[field.id] ?? ""}
              placeholder={field.placeholder}
              onChange={(e) =>
                dispatch({
                  type: "SET_META",
                  field: field.id,
                  value: e.target.value,
                })
              }
            />
            {field.helper ? (
              <p className="text-muted-foreground mt-1 text-xs">
                {field.helper}
              </p>
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
