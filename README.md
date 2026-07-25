# Accredian Enterprise — Partial Clone

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing
page, built for a Full Stack Developer Intern assignment. Built with Next.js (App Router),
TypeScript, and Tailwind CSS, with a working lead-capture form backed by a Next.js API route.

> Live demo: https://accredian-enterprise-clone-lovat-three.vercel.app

> Repo: https://github.com/DEEPALI0505/accredian-enterprise-clone
---

## Tech stack

| Layer      | Choice                                             |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 14 (App Router), TypeScript                 |
| Styling    | Tailwind CSS, custom design tokens (colors/type)    |
| Fonts      | `next/font/google` — Fraunces (display), Inter (body), IBM Plex Mono (utility) |
| API        | Next.js Route Handler (`app/api/lead/route.ts`)     |
| Deployment | Vercel                                              |

No external UI kit was used — every component (`Navbar`, `Hero`, `Offerings`,
`HowItWorks`, `Stats`, `Testimonials`, `LeadForm`, `Contact`, `Footer`) is written from
scratch and composed in `app/page.tsx`, so the whole page is a tree of small,
independently reusable pieces rather than one long file.

## Getting started locally

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

To build and run a production build locally:

```bash
npm run build
npm start
```

No environment variables are required — the lead form posts to an internal API route,
not an external service.

## Deploying to Vercel

1. Push this repository to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — leave the default build command (`next build`) and
   output settings as-is, then click **Deploy**.
4. Once deployed, copy the live URL into the top of this README and your submission form.

## Pushing to GitHub (if you haven't already)

```bash
git init
git add .
git commit -m "Initial commit: Accredian Enterprise partial clone"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Approach

1. **Scoped the content first.** Rather than guessing at layout, I looked at what the real
   Accredian Enterprise page communicates — partner universities (IITs/IIMs), program
   library, live mentorship, an enterprise analytics dashboard, a rollout process,
   outcome stats, and testimonials — and treated those as the sections to rebuild, in
   `lib/data.ts`, so content is centralized and components stay presentation-only.
2. **Component-first structure.** Every visual block is its own component under
   `components/`, taking no required props and pulling from shared mock data, so sections
   can be reordered, reused, or removed without touching other files.
3. **Design direction.** Instead of a generic SaaS look, the palette and signature element
   (the circular "seal" graphic in the hero, the dashed "stitch line" dividers) lean into
   the accreditation/certification theme that's specific to Accredian's business, rather
   than a stock dashboard screenshot or hero illustration.
4. **Functional requirement — API integration.** The bonus lead-capture form
   (`components/LeadForm.tsx`) posts JSON to `app/api/lead/route.ts`, a real Next.js
   Route Handler that validates the payload (required fields, email format) and returns
   proper success/error responses, which the form surfaces inline.
5. **Responsiveness.** Built mobile-first with Tailwind breakpoints; the nav collapses
   into a slide-down menu below `md`, and grids collapse from 3/4 columns down to 1–2 on
   small screens.

## AI usage

I used Claude (Anthropic) throughout this build. Being transparent about where it helped:

**Where AI helped:**
- Scaffolding the Next.js App Router project structure (`app/`, `components/`, `lib/`)
  and the Tailwind config with custom design tokens.
- Generating first-draft copy for each section (features, process steps, testimonials,
  stats) based on publicly available descriptions of what Accredian Enterprise offers.
- Writing the Next.js API route (`app/api/lead/route.ts`) with request validation and
  proper HTTP status codes.
- Drafting this README structure.

**What I reviewed and would adjust manually:**
- Verified the project actually builds cleanly (`npm run build`) and fixed a dependency
  version (pinned `next` to a patched 14.2.x release instead of an older vulnerable one).
- Would tune the color palette and hero composition further by eye once deployed, and
  compare side-by-side against the real site for section order and emphasis.
- Would replace the in-memory mock "database" in the API route with a real persistence
  layer (see below) before treating this as production-ready.
- Copy in `lib/data.ts` is illustrative, not scraped or copied from the live site, and
  should be revisited against the real product for accuracy before any real use.

## Known limitations / what I'd improve with more time

- **Persistence:** `app/api/lead/route.ts` stores submissions in an in-memory array,
  which is fine for demonstrating the request/response contract but does **not**
  persist across serverless invocations on Vercel. Next step: wire it to a real store
  (Supabase/Postgres, Airtable, or even a Google Sheet via its API) and add a
  confirmation email via Resend or similar.
- **Content accuracy:** Section copy approximates the real Accredian Enterprise site's
  themes rather than reproducing it; a closer pass would involve manually reviewing the
  live site section-by-section for tone and structure.
- **Animation:** Motion is intentionally minimal (a slow rotating seal ring in the hero,
  respecting `prefers-reduced-motion`). With more time I'd add subtle scroll-triggered
  reveals for section entrances.
- **Testing:** No automated tests yet. I'd add component tests (React Testing Library)
  for the `LeadForm` validation states and a basic Playwright smoke test for navigation.
- **Accessibility pass:** Focus states and semantic landmarks are in place, but a full
  audit (axe, keyboard-only walkthrough, color contrast check on the accent gold against
  the paper background) is still worth doing.

## Project structure

```
app/
  api/lead/route.ts   # Lead capture API route (validation + mock persistence)
  layout.tsx           # Root layout, fonts, metadata
  page.tsx             # Composes all sections
  globals.css          # Tailwind layers + design-token utilities
components/
  Navbar.tsx
  Hero.tsx
  LogosStrip.tsx
  Offerings.tsx
  HowItWorks.tsx
  Stats.tsx
  Testimonials.tsx
  Contact.tsx
  LeadForm.tsx
  Footer.tsx
lib/
  data.ts              # Centralized mock content for all sections
```
