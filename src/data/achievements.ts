import type { Localized } from '../i18n'

export type AchievementLevel = 'local' | 'national' | 'regional' | 'international'

/** A WebP photo under /public with its intrinsic size. */
export interface AchievementPhoto {
  src: string
  width: number
  height: number
  alt: Localized
}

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
  /** Photos (pitch, ceremony, certificate…) shown one at a time in a slider on the achievements page; `image` stays the cover on the home page. */
  gallery?: AchievementPhoto[]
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
    date: '2026-11-15',
    title: L('Première place aux CSTAM Book Global Awards', 'First place in the CSTAM Book Global Awards'),
    description: L(
      'CSTAM-TUNIBOT, le robot serveur autonome de l’équipe ConnectENIT, remporte la première place des CSTAM Book Global Awards, décernés par le CSTAM 3.0 en collaboration avec ABBK à Yasmine Hammamet.',
      'CSTAM-TUNIBOT, team ConnectENIT’s autonomous waiter robot, takes first place in the CSTAM Book Global Awards, presented by CSTAM 3.0 in collaboration with ABBK in Yasmine Hammamet.',
    ),
    level: 'national',
    recipient: L('Équipe ConnectENIT · CSTAM-TUNIBOT', 'Team ConnectENIT · CSTAM-TUNIBOT'),
    image: '/achievements/cstam3-tunibot-pitch.webp',
    gallery: [
      {
        src: '/achievements/cstam3-tunibot-stage.webp',
        width: 502,
        height: 373,
        alt: L('L’équipe ConnectENIT sur scène pour recevoir la première place', 'Team ConnectENIT on stage receiving first place'),
      },
      {
        src: '/achievements/cstam3-tunibot-pitch.webp',
        width: 1600,
        height: 1059,
        alt: L('Présentation de CSTAM-TUNIBOT au CSTAM 3.0', 'CSTAM-TUNIBOT being presented at CSTAM 3.0'),
      },
      {
        src: '/achievements/cstam3-tunibot-certificate.webp',
        width: 612,
        height: 484,
        alt: L('Certificat de reconnaissance de la première place', 'First place certificate of recognition'),
      },
    ],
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
    image: '/achievements/cstam3-olivebranch-team.webp',
    gallery: [
      {
        src: '/achievements/cstam3-olivebranch-pitch.webp',
        width: 1600,
        height: 1059,
        alt: L('Présentation d’OliveBranch devant le jury du défi OliveSoft', 'OliveBranch being pitched to the OliveSoft challenge jury'),
      },
      {
        src: '/achievements/cstam3-olivebranch-team.webp',
        width: 1600,
        height: 1066,
        alt: L('Les finalistes du défi OliveSoft avec leurs certificats au CSTAM 3.0', 'OliveSoft challenge finalists with their certificates at CSTAM 3.0'),
      },
    ],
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
    image: '/achievements/cstam3-non-technical-stage.webp',
    award: L('Top 3', 'Top 3'),
    subject: L('Défi non technique', 'Non-technical challenge'),
    issuer: 'CSTAM 3.0',
    color: '#a8641f',
    url: CSTAM3,
  },
  {
    id: 'r8-chapter-of-the-month-2025-02',
    date: '2025-02',
    title: L(
      'Chapitre du mois IEEE CS Région 8 · février 2025',
      'IEEE CS Region 8 Chapter of the Month · February 2025',
    ),
    description: L(
      'L’IEEE Computer Society Région 8 (Europe, Moyen-Orient et Afrique) désigne le chapitre « chapitre du mois » de février 2025, une distinction rappelée au TSYP 13 parmi les prix internationaux des unités de la section IEEE Tunisie.',
      'The IEEE Computer Society Region 8 (Europe, Middle East & Africa) names the chapter its chapter of the month for February 2025, a recognition featured at TSYP 13 among the international awards of IEEE Tunisia Section units.',
    ),
    level: 'regional',
    recipient: L('Le chapitre', 'The chapter'),
    image: '/achievements/chapter-of-the-month-2025-02.webp',
    gallery: [
      {
        src: '/achievements/chapter-of-the-month-2025-02.webp',
        width: 1024,
        height: 1024,
        alt: L(
          'Publication de l’IEEE Computer Society Région 8 mettant à l’honneur l’IEEE CS ENIT SBC',
          'IEEE Computer Society Region 8 post featuring IEEE CS ENIT SBC',
        ),
      },
      {
        src: '/achievements/chapter-of-the-month-2025-02-tsyp13.webp',
        width: 1170,
        height: 1003,
        alt: L(
          'La distinction affichée au TSYP 13 parmi les prix internationaux 2025 de la section IEEE Tunisie',
          'The recognition on screen at TSYP 13 among the IEEE Tunisia Section’s 2025 international awards',
        ),
      },
    ],
    award: L('Chapitre du mois', 'Chapter of the month'),
    subject: L('Février 2025', 'February 2025'),
    issuer: 'IEEE CS Region 8',
    color: '#c46a12',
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
