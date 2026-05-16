"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { InterviewSectionDef } from "@/lib/prompts";
import { PromptField } from "@/components/interview/PromptField";

export function SectionStep({ section }: { section: InterviewSectionDef }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{section.title}</CardTitle>
        <p className="text-muted-foreground text-sm">{section.blurb}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {section.prompts.map((prompt, index) => (
          <div key={prompt.id} className="space-y-6">
            {index > 0 ? <Separator /> : null}
            <PromptField section={section.key} prompt={prompt} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
