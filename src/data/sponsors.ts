export interface Sponsor {
  name: string
  logo: string
  width: number
  height: number
  /** Optional website; only set when confirmed by the chapter. */
  url?: string
  /** Logo is white-on-transparent: shown on a dark card. */
  onDark?: boolean
}

/** Sponsors and local partners (non-IEEE). */
export const sponsors: Sponsor[] = [
  { name: '9antra.tn', logo: '/sponsors/9antra.webp', width: 240, height: 240, url: 'https://9antra.tn/' },
  { name: 'Amen Bank', logo: '/sponsors/amen-bank.webp', width: 480, height: 159 },
  { name: 'Orange Digital Center', logo: '/sponsors/orange-digital-center.webp', width: 480, height: 105 },
  { name: 'L’intégrale Groupe Scolaire', logo: '/sponsors/lintegrale.webp', width: 240, height: 240 },
  {
    name: 'Centre Culturel et Sportif de la Jeunesse de Ben Arous',
    logo: '/sponsors/ccsj-ben-arous.webp',
    width: 240,
    height: 240,
  },
]

/** IEEE entities supporting the chapter. */
export const ieeeSupporters: Sponsor[] = [
  { name: 'IEEE Foundation', logo: '/sponsors/ieee-foundation.webp', width: 289, height: 64, onDark: true },
  { name: 'IEEE Students', logo: '/sponsors/ieee-students.webp', width: 480, height: 193, onDark: true },
  {
    name: 'IEEE Young Professionals Tunisia',
    logo: '/sponsors/ieee-yp-tunisia.webp',
    width: 480,
    height: 104,
    onDark: true,
  },
  { name: 'IEEE ENIT Student Branch', logo: '/partners/enit-sb.webp', width: 600, height: 226 },
  { name: 'IEEE Computer Society Tunisia Chapter', logo: '/partners/cs-tunisia-chapter.webp', width: 600, height: 252 },
  { name: 'IEEE Tunisia Section', logo: '/partners/ieee-tunisia-section.webp', width: 447, height: 252 },
]
