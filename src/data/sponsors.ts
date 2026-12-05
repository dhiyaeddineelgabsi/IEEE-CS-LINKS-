export interface Sponsor {
  name: string
  /**
   * Logo in its real colours under /public/partners, on a transparent
   * background (white boxes removed; white-only IEEE logos drawn in IEEE blue)
   * so every logo sits on the same light tile.
   */
  logo: string
  width: number
  height: number
  /** Optional website; only set when confirmed by the chapter. */
  url?: string
}

/** Sponsors and local partners (non-IEEE). */
export const sponsors: Sponsor[] = [
  { name: '9antra.tn', logo: '/partners/9antra.webp', width: 238, height: 238, url: 'https://9antra.tn/' },
  { name: 'Amen Bank', logo: '/partners/amen-bank.webp', width: 480, height: 159 },
  { name: 'Orange Digital Center', logo: '/partners/orange-digital-center.webp', width: 480, height: 105 },
  { name: 'L’intégrale Groupe Scolaire', logo: '/partners/lintegrale.webp', width: 152, height: 240 },
  {
    name: 'Centre Culturel et Sportif de la Jeunesse de Ben Arous',
    logo: '/partners/ccsj-ben-arous.webp',
    width: 240,
    height: 240,
  },
]

/** IEEE entities supporting the chapter. */
export const ieeeSupporters: Sponsor[] = [
  { name: 'IEEE Foundation', logo: '/partners/ieee-foundation.webp', width: 289, height: 64 },
  { name: 'IEEE Students', logo: '/partners/ieee-students.webp', width: 480, height: 193 },
  { name: 'IEEE Young Professionals Tunisia', logo: '/partners/ieee-yp-tunisia.webp', width: 480, height: 104 },
  { name: 'IEEE ENIT Student Branch', logo: '/partners/enit-sb.webp', width: 571, height: 147 },
  { name: 'IEEE Computer Society Tunisia Chapter', logo: '/partners/cs-tunisia-chapter.webp', width: 600, height: 246 },
  { name: 'IEEE Tunisia Section', logo: '/partners/ieee-tunisia-section.webp', width: 401, height: 210 },
]
