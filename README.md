# IEEE CS ENIT — Official Website

Official bilingual (FR/EN) website of the **IEEE Computer Society ENIT Student Chapter** (Tunis, Tunisia): events archive (2018 → today), workshops & resources, projects, team and social links.

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript, [Tailwind CSS v4](https://tailwindcss.com/), react-router-dom v7
- Static prerender of every FR/EN page at build time (SEO), hydrated on the client
- Self-hosted fonts (`@fontsource-variable`), WebP images, light/dark themes, `prefers-reduced-motion` support
- Deployed on [Vercel](https://vercel.com/)

## Commands

```bash
npm install
npm run dev       # dev server
npm run build     # type-check + client build + SSR build + prerender (dist/)
npm run lint      # oxlint
npm run preview   # serve the built site
```

## Content

Everything is data-driven in [`src/data/`](src/data/):

| File | Content |
| --- | --- |
| `events.ts` | Event catalogue. An event with a `summary` gets its own page; others link to their public vTools report. |
| `workshops.ts` | Resources (PDF / video / link) per workshop |
| `team.ts`, `projects.ts` | Board and projects (public information only — no phone numbers or personal e-mails) |
| `site.ts` | Home stats and the optional `nextEvent` countdown (`null` hides it) |
| `links.ts` | Social links |

Texts live in [`src/i18n/`](src/i18n/) (`fr.ts` is the source, `en.ts` must match). Images go in `public/` as WebP (≤ 1600 px) with explicit `width`/`height`.

The hero video (`public/hero/techx-loop.mp4`) is a short muted loop; users who prefer reduced motion get the poster image instead.

## SEO

Each page renders `<Seo />` (title, description, canonical, hreflang, Open Graph, JSON-LD). `sitemap.xml` is generated at build time. Set `VITE_SITE_URL` (and update `public/robots.txt`) when using a custom domain.

## Workflow

- `main` — stable, deployed to production
- `dev` — integration branch; work arrives through short `feat/*`, `fix/*`, `chore/*` branches
- CI runs lint + build on both. Merge `dev` into `main` only for a validated release.
