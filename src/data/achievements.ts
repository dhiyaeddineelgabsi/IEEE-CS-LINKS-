import type { Localized } from '../i18n'

export type AchievementLevel = 'local' | 'national' | 'regional' | 'international'

export interface Achievement {
  id: string
  /** ISO date (or `YYYY-MM`) of the award. */
  date: string
  title: Localized
  description: Localized
  level: AchievementLevel
  /** Who received it, e.g. the chapter, a team, a member. */
  recipient?: Localized
  /** Photo under /public (WebP, ≤1600 px). */
  image?: string
  /** Public proof: announcement, certificate, vTools report… */
  url?: string
  /** Related event slug in `events.ts`. */
  eventSlug?: string
  /** Placeholder waiting for real data: only rendered outside production (`__SHOW_DRAFTS__`). */
  draft?: boolean
}

const L = (fr: string, en: string): Localized => ({ fr, en })

/**
 * Awards and recognitions of the chapter and its members, newest first.
 * TODO(board): replace the drafts below with the real list (title, date, level, proof link, photo).
 */
const all: Achievement[] = [
  {
    id: 'draft-techx-2026',
    date: '2026-11',
    title: L('Exemple · TechX 2026, hackathon de référence', 'Example · TechX 2026, a reference hackathon'),
    description: L(
      'Brouillon : remplacez ce texte par une vraie distinction (prix, label, classement) avec sa source.',
      'Draft: replace this text with a real award (prize, label, ranking) and its source.',
    ),
    level: 'national',
    recipient: L('Le chapitre', 'The chapter'),
    image: '/events/techx/0030.webp',
    eventSlug: 'techx-2026',
    draft: true,
  },
  {
    id: 'draft-ieeextreme',
    date: '2025-10',
    title: L('Exemple · Classement IEEEXtreme', 'Example · IEEEXtreme ranking'),
    description: L(
      'Brouillon : rang mondial / national d’une équipe du chapitre au concours IEEEXtreme.',
      'Draft: world / national rank of a chapter team at the IEEEXtreme contest.',
    ),
    level: 'international',
    recipient: L('Équipe du chapitre', 'Chapter team'),
    draft: true,
  },
  {
    id: 'draft-chapter-award',
    date: '2025-03',
    title: L('Exemple · Prix du meilleur chapitre', 'Example · Best chapter award'),
    description: L(
      'Brouillon : distinction reçue de la section IEEE Tunisie ou de la Computer Society.',
      'Draft: recognition received from the IEEE Tunisia Section or the Computer Society.',
    ),
    level: 'regional',
    recipient: L('Le chapitre', 'The chapter'),
    draft: true,
  },
]

export const achievements: Achievement[] = all
  .filter((a) => !a.draft || __SHOW_DRAFTS__)
  .sort((a, b) => b.date.localeCompare(a.date))
