# Case Study Interviewer

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Falexnicolai%2FCase-Study-Creator)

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

## Deploy

The app is fully client-side — no server, database, or environment variables —
so it deploys as a standard Next.js project.

1. Click the **Deploy with Vercel** button above (or import the repo at
   [vercel.com/new](https://vercel.com/new)).
2. Vercel auto-detects Next.js; keep the default build settings.
3. Deploy. Pushes to `main` redeploy automatically, and every pull request
   gets its own preview URL.

## Project structure

- `app/` — landing page (`/`) and interview workspace (`/interview`)
- `components/` — `ui/` (shadcn primitives) plus feature components for the
  interview, screenshots, preview, export, and print layout
- `lib/` — schema, interview prompts, in-memory state, synthesis, and the
  Markdown/zip export pipeline
