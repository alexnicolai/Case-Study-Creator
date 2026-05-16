import Link from "next/link";
import {
  ArrowRight,
  FileText,
  FileDown,
  Images,
  MessagesSquare,
  PenLine,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const STEPS = [
  {
    icon: MessagesSquare,
    title: "Answer guided prompts",
    body: "Move through focused interview questions, one section at a time — no blank editor.",
  },
  {
    icon: Images,
    title: "Add screenshots with context",
    body: "Upload artifacts and tell us why each one matters so captions write themselves.",
  },
  {
    icon: PenLine,
    title: "Review & edit the draft",
    body: "Your answers are synthesized into structured sections you can tweak inline.",
  },
];

const OUTPUTS = [
  {
    icon: FileText,
    title: "Markdown package",
    body: "A zip with case-study.md and an assets/ folder — drop it straight into a static site.",
  },
  {
    icon: FileDown,
    title: "Print-ready PDF",
    body: "The same content as a clean, paginated document for interviews, email, or print.",
  },
];

export default function LandingPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-14 text-center">
        <Badge variant="secondary" className="mb-6">
          Portfolio case studies, without the blank page
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Talk through your project.
          <br />
          Get a publishable case study.
        </h1>
        <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-lg">
          Case Study Interviewer guides you through a structured interview about
          a real project, then turns your answers and screenshots into a
          portfolio-ready Markdown package and a print-friendly PDF.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/interview">
              Start interview
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <p className="text-muted-foreground mt-4 text-sm">
          No account needed. Everything stays in your browser for the session.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <Card key={step.title}>
              <CardContent className="space-y-3">
                <div className="bg-secondary text-secondary-foreground flex size-9 items-center justify-center rounded-md">
                  <step.icon className="size-5" />
                </div>
                <div className="text-muted-foreground text-xs font-medium">
                  Step {index + 1}
                </div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <h2 className="text-center text-xl font-semibold tracking-tight">
          Two exports from one interview
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {OUTPUTS.map((out) => (
            <Card key={out.title}>
              <CardContent className="flex gap-4">
                <div className="bg-primary text-primary-foreground flex size-10 shrink-0 items-center justify-center rounded-md">
                  <out.icon className="size-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-medium">{out.title}</h3>
                  <p className="text-muted-foreground text-sm">{out.body}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 overflow-hidden">
          <CardContent>
            <div className="text-muted-foreground mb-3 text-xs font-medium tracking-wide uppercase">
              Sample output
            </div>
            <pre className="bg-muted text-muted-foreground overflow-x-auto rounded-md p-4 text-xs leading-relaxed">
              {`# Redesigning onboarding for higher activation

*A mobile UX case study*

## Overview
A plain-language summary of the project and why it mattered...

## The challenge
The core problem, framed for a reader who is skimming...

![Final onboarding flow](./assets/03-final-screen.png)
*Final onboarding flow — one decision per screen.*

## Impact
What changed after launch, quantitative or qualitative...`}
            </pre>
          </CardContent>
        </Card>

        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link href="/interview">
              Start your case study
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
