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

- `src/App.tsx` — routes are language-prefixed: `/:lang` (`fr` | `en`) → `LangLayout` validates the segment and wraps the shell (`Navbar`, `Footer`, skip-link, background) in `I18nProvider`; children are `index` (Home), `workshops`, `workshop/:id`. Un-prefixed legacy URLs (`/workshops`) are redirected to `/<detected-lang>/...`; `/` redirects to the detected language (localStorage `lang`, then `navigator.language`, default `en`). SPA fallback is in both `vercel.json` and `public/_redirects`.
- **i18n** (`src/i18n/`): `fr.ts` is the source dictionary (its type is `Dictionary`), `en.ts` must match it. Use `const { t, lang, path } = useI18n()`; always build internal links with `path('/workshops')` so the language prefix is kept. Content data uses `Localized` (`{ fr, en }`) fields.
- **Theming**: light/dark via a `.dark` class on `<html>` (set before paint by an inline script in `index.html`, toggled by `hooks/useTheme`). Components use semantic Tailwind tokens defined in `src/index.css` (`bg-surface`, `bg-surface-2`, `border-line`, `text-fg`, `text-muted`, `text-subtle`, `text-brand`, `text-warn`) instead of `slate-*`/`white`; use `bg-brand-solid` for fixed-colour solid backgrounds. Logos swap with `ThemedImage` (`*-white.png` variants in `public/`).
- **Content is data-driven**:
  - `src/data/links.ts` — `socialLinks` and `events`; the events section only renders when `events` is non-empty.
  - `src/data/workshops.ts` — single source for workshops (localized title/summary/description + `resources`). Adding a workshop = one entry here; `WorkshopDetail` renders every workshop generically.
- Workshop images/PDFs are served from `public/workshops/` and referenced by absolute path (`/workshops/...`).
- `dist/` is committed/present locally but is build output; don't edit it.

## Git workflow

`main` is stable/production; `dev` is the integration branch. Push work to `dev` (via short `feat/*`, `fix/*`, `chore/*` branches); merge `dev` into `main` only for a validated stable release. CI runs lint + build on both.
