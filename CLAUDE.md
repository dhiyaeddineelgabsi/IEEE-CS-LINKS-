# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Official link hub / website of the IEEE Computer Society ENIT Student Chapter (Tunis). A small Vite + React 19 + TypeScript SPA styled with Tailwind CSS v4 (via `@tailwindcss/vite`), react-router-dom v7, and react-icons. Deployed on Vercel from `main`. Site content is largely in French (workshop copy); keep new workshop text consistent.

The git repo root is this directory (`ieee-cs-enit-links`). The parent folder (`ieee cs interface`) holds raw assets (logos, workshop source PDFs/images, empty `events/` folders) and is not part of the app.

## Commands

```bash
npm install
npm run dev       # vite dev server
npm run build     # tsc -b, vite build, SSR build, then scripts/prerender.mjs (static HTML for every FR/EN page + sitemap.xml)
npm run lint      # oxlint (config: .oxlintrc.json; rules-of-hooks is an error)
npm run preview   # serve built dist
```

There is no test suite; `npm run build` (which type-checks and prerenders every route) is the check that CI runs after lint. The dev server ignores `dist/` and `dist-ssr/` on purpose: watching them crashes it with EBUSY on Windows during a build.

## Architecture

- `src/App.tsx` — routes are language-prefixed: `/:lang` (`fr` | `en`) → `LangLayout` validates the segment and wraps the shell (`Navbar`, `Footer`, skip-link, background) in `I18nProvider`; children are `index` (Home), `events`, `events/archive`, `events/:slug`, `workshops`, `workshop/:id`, `projects`, `team`, `achievements` (the old `about` route redirects to it). Pages are `lazy()`-loaded behind `Suspense`. A new indexable page must also be added to `pages` in `src/routes.ts`, or it won't be prerendered or listed in the sitemap. Un-prefixed legacy URLs (`/workshops`) are redirected to `/<detected-lang>/...`; `/` redirects to the detected language (localStorage `lang`, then `navigator.language`, default `en`). SPA fallback is in both `vercel.json` and `public/_redirects`.
- **i18n** (`src/i18n/`): `fr.ts` is the source dictionary (its type is `Dictionary`), `en.ts` must match it. Use `const { t, lang, path } = useI18n()`; always build internal links with `path('/workshops')` so the language prefix is kept. Content data uses `Localized` (`{ fr, en }`) fields.
- **Theming**: light/dark via a `.dark` class on `<html>` (set before paint by an inline script in `index.html`, toggled by `hooks/useTheme`). Components use semantic Tailwind tokens defined in `src/index.css` (`bg-surface`, `bg-surface-2`, `border-line`, `text-fg`, `text-muted`, `text-subtle`, `text-brand`, `text-warn`) instead of `slate-*`/`white`; use `bg-brand-solid` for fixed-colour solid backgrounds. Logos swap with `ThemedImage` (`*-white.png` variants in `public/`).
- **Content is data-driven** (all in `src/data/`):
  - `events.ts` — the chapter's event catalogue (2018 → 2026), the main content source. Internal meetings/assemblies/handovers are deliberately excluded. An event gets its own page (`/events/:slug`) only if it has a `summary`; otherwise cards link to its public vTools report (`vtools` id). `series` groups sessions/editions, `gallery` adds photos, `workshopId` links to resources in `workshops.ts`, `imageIsScreenshot` keeps Meet captures off the home page. Dates follow the vTools event list; some vTools texts disagree with the list (typos), so verify against both before editing.
  - `site.ts` — home hero stats (derived from `events.ts` + CS member count from the activity report) and `nextEvent` (set it to show the countdown section; `null` hides it).
  - `team.ts`, `projects.ts` — board (public data only: never add phone numbers, IEEE IDs or personal e-mails) and projects.
  - `workshops.ts` — resources (PDF/video/link) per workshop; `WorkshopDetail` renders every workshop generically.
  - `achievements.ts` — awards shown on `/achievements` (certificate cards; `project` / `eventSlug` link to `projects.ts` / `events.ts`; `pending` shows a "coming soon" badge).
  - `sponsors.ts` — sponsor/partner logos (transparent WebP in `public/partners/`; only set `url` when confirmed by the chapter).
  - `intro.ts` — photos for the `HeroIntro` launch animation (`public/intro/`, ≤900 px).
  - `links.ts` — social links.
- **Drafts**: `__SHOW_DRAFTS__` (compile-time constant from `vite.config.ts`, declared in `src/globals.d.ts`) is `true` everywhere except Vercel production (`VERCEL_ENV=production`). Placeholder content (`draft: true` achievements, team "fun side" placeholders) is gated on it, so it shows in dev and previews but never on the live site.
- Images: optimised WebP under `public/events/` (+ `events/techx/`), `public/team/`, `public/projects/`, `public/partners/` (≤1600 px wide; originals are not committed). Keep that format and give `<img>` explicit `width`/`height`.
- Workshop images/PDFs are served from `public/workshops/` and referenced by absolute path (`/workshops/...`).
- `dist/` is committed/present locally but is build output; don't edit it.

## SEO / prerender

- `src/components/Seo.tsx` renders per-page `<title>`, description, canonical, hreflang, Open Graph/Twitter and JSON-LD (React 19 hoists them into `<head>`). Every page must include `<Seo />`; use `noindex` for non-content pages.
- `src/entry-server.tsx` + `scripts/prerender.mjs` prerender every route in `src/routes.ts` (new pages/events with a `summary`/workshops are picked up automatically) to `dist/<lang>/<page>/index.html`; `dist/index.html` stays the SPA fallback (legacy URLs, `/`). The client uses `hydrateRoot` when the root has content, so render code must be SSR-safe (no `window`/`matchMedia` during render; use `useSyncExternalStore` with a server snapshot).
- Canonical origin: `VITE_SITE_URL` (default `https://ieee-cs-links.vercel.app`). Fonts are self-hosted via `@fontsource-variable/*`.

## Git workflow

`main` is stable/production; `dev` is the integration branch. Push work to `dev` (via short `feat/*`, `fix/*`, `chore/*` branches); merge `dev` into `main` only for a validated stable release. CI runs lint + build on both.
