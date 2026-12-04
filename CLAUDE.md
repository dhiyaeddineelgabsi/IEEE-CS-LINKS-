# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Official link hub / website of the IEEE Computer Society ENIT Student Chapter (Tunis). A small Vite + React 19 + TypeScript SPA styled with Tailwind CSS v4 (via `@tailwindcss/vite`), react-router-dom v7, and react-icons. Deployed on Vercel from `main`. Site content is largely in French (workshop copy); keep new workshop text consistent.

The git repo root is this directory (`ieee-cs-enit-links`). The parent folder (`ieee cs interface`) holds raw assets (logos, workshop source PDFs/images, empty `events/` folders) and is not part of the app.

## Commands

```bash
npm install
npm run dev       # vite dev server
npm run build     # tsc -b && vite build (type-check is part of build)
npm run lint      # oxlint (config: .oxlintrc.json)
npm run preview   # serve built dist
```

There is no test suite.

## Architecture

- `src/App.tsx` — shared shell (background, `Navbar`, `Footer`, `ScrollToTop`) and routes: `/` (Home), `/workshops` (list), `/workshop/:id` (detail), anything else redirects to `/`. SPA fallback is configured in both `vercel.json` and `public/_redirects`.
- **Content is data-driven**:
  - `src/data/links.ts` — `socialLinks` and `events` arrays; the "Our Previous Events" section only renders when `events` is non-empty.
  - `src/data/workshops.ts` — `workshops` list used by the Workshops page cards.
- **Workshop detail pages need two registrations.** Each workshop has an entry in `src/data/workshops.ts` (card: id, title, description, image) *and* a page component in `src/pages/workshop-details/` that wraps `components/WorkshopDetail` with its resources (PDF / video / link). The component must be added to the `workshopPages` map in `src/pages/workshop-details/index.ts`, keyed by the same `id`; `WorkshopRoute` redirects to `/workshops` if the id is unmapped.
- Workshop images/PDFs are served from `public/workshops/` and referenced by absolute path (`/workshops/...`).
- Theme tokens (`ieee-blue` `#00629B`, CS orange `#FAA41A`, Montserrat headings, Inter body) are defined in `src/index.css`.
- `dist/` is committed/present locally but is build output; don't edit it.

## Git workflow

`main` is stable/production; `dev` is the integration branch. Push work to `dev` (via short `feat/*`, `fix/*`, `chore/*` branches); merge `dev` into `main` only for a validated stable release. CI runs lint + build on both.
