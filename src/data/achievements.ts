import type { Localized } from '../i18n'

export type AchievementLevel = 'local' | 'national' | 'regional' | 'international'

export interface Achievement {
  id: string
  /** ISO date (or `YYYY-MM`) of the award. */
  date: string
  title: Localized
  description: Localized
  level: AchievementLevel
  /** Certificate card on the achievements page: the distinction ("1st place"), what won it, who awarded it, card colour. */
  award?: Localized
  subject?: Localized
  issuer?: string
  color?: string
  /** Related project id in `projects.ts`. */
  project?: string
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
  /** Announced but results not out yet: shown with a "coming soon" badge. */
  pending?: boolean
}

const L = (fr: string, en: string): Localized => ({ fr, en })

/** vTools page of CSTAM 3.0 (14–15 Nov 2026, Hammamet). */
const CSTAM3 = 'https://events.vtools.ieee.org/m/522933'

/** Awards and recognitions of the chapter and its members (sorted newest first below). */
const all: Achievement[] = [
  {
    id: 'cstam3-tunibot-global-award',
    date: '2026-11',
    title: L('1re place · CSTAM Book Global Awards, CSTAM 3.0', '1st place · CSTAM Book Global Awards, CSTAM 3.0'),
    description: L(
      'CSTAM-TUNIBOT, le robot serveur autonome de l’équipe ConnectENIT, remporte la première place des CSTAM Book Global Awards lors du CSTAM 3.0 à Hammamet.',
      'CSTAM-TUNIBOT, team ConnectENIT’s autonomous waiter robot, takes first place at the CSTAM Book Global Awards during CSTAM 3.0 in Hammamet.',
    ),
    level: 'national',
    recipient: L('Équipe ConnectENIT · CSTAM-TUNIBOT', 'Team ConnectENIT · CSTAM-TUNIBOT'),
    image: '/projects/tunibot.webp',
    award: L('1re place', '1st place'),
    subject: L('CSTAM-TUNIBOT', 'CSTAM-TUNIBOT'),
    issuer: 'CSTAM 3.0',
    color: '#5d3f87',
    project: 'cstam-tunibot',
    url: CSTAM3,
  },
  {
    id: 'cstam3-olivesoft-top3',
    date: '2026-11',
    title: L('Top 3 · Défi OliveSoft, CSTAM 3.0', 'Top 3 · OliveSoft challenge, CSTAM 3.0'),
    description: L(
      'OliveBranch, la plateforme de veille d’appels d’offres de l’équipe Integrale IT, se classe parmi les trois meilleurs projets du défi OliveSoft.',
      'OliveBranch, team Integrale IT’s tender intelligence platform, ranks among the top three projects of the OliveSoft challenge.',
    ),
    level: 'national',
    recipient: L('Équipe Integrale IT · OliveBranch', 'Team Integrale IT · OliveBranch'),
    image: '/projects/olivebranch.webp',
    award: L('Top 3', 'Top 3'),
    subject: L('OliveBranch', 'OliveBranch'),
    issuer: 'CSTAM 3.0',
    color: '#1d6f63',
    project: 'olivebranch',
    url: CSTAM3,
  },
  {
    id: 'cstam3-non-technical-top3',
    date: '2026-11',
    title: L('Top 3 · Défi non technique, CSTAM 3.0', 'Top 3 · Non-technical challenge, CSTAM 3.0'),
    description: L(
      'Le chapitre se classe dans le top 3 du défi non technique du CSTAM 3.0, l’assemblée annuelle de l’IEEE Computer Society Tunisie.',
      'The chapter ranks in the top 3 of the CSTAM 3.0 non-technical challenge, the annual meeting of the IEEE Computer Society Tunisia.',
    ),
    level: 'national',
    recipient: L('Le chapitre', 'The chapter'),
    award: L('Top 3', 'Top 3'),
    subject: L('Défi non technique', 'Non-technical challenge'),
    issuer: 'CSTAM 3.0',
    color: '#a8641f',
    url: CSTAM3,
  },
  {
    id: 'ieeextreme-20',
    date: '2026-10',
    title: L('Classements IEEEXtreme 20.0', 'IEEEXtreme 20.0 rankings'),
    description: L(
      'Les classements des équipes du chapitre seront ajoutés dès la publication des résultats officiels.',
      'The chapter teams’ rankings will be added as soon as the official results are published.',
    ),
    level: 'international',
    pending: true,
    award: L('Classement', 'Ranking'),
    subject: L('IEEEXtreme 20.0', 'IEEEXtreme 20.0'),
    issuer: 'IEEE',
    color: '#1e3a66',
    url: 'https://ieeextreme.org/',
  },
]

export const achievements: Achievement[] = all
  .filter((a) => !a.draft || __SHOW_DRAFTS__)
  .sort((a, b) => b.date.localeCompare(a.date))
