# Case Study Interviewer

A web app that guides you through a structured interview about a real project,
collects written answers and screenshots, and produces two portfolio-ready
deliverables:

- a **Markdown package** (`case-study.md` + an `assets/` folder), and
- a **print-friendly PDF**.

It removes the blank-page problem — talk through your project in guided steps
instead of writing a case study from scratch.

## How it works

1. **Project basics** — title, role, company, timeline, tools.
2. **Guided interview** — six focused sections (context, challenge, discovery,
   process, solution, impact), one prompt at a time.
3. **Screenshots** — upload artifacts, tag each with a section, and note why it
   matters so captions write themselves.
4. **Generate** — answers are synthesized into structured case-study sections.
5. **Review & edit** — tweak any section or caption inline.
6. **Export** — download a Markdown zip or save a PDF via the print dialog.

Synthesis is deterministic and template-based — no AI API calls. Everything
stays in the browser for the session; nothing is saved or uploaded.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- `zod` for schema validation, `jszip` for the Markdown package
- PDF export via a print stylesheet + `window.print()`

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

- `app/` — landing page (`/`) and interview workspace (`/interview`)
- `components/` — `ui/` (shadcn primitives) plus feature components for the
  interview, screenshots, preview, export, and print layout
- `lib/` — schema, interview prompts, in-memory state, synthesis, and the
  Markdown/zip export pipeline
