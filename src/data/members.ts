export type Recognition = 'golden' | 'month'

export interface FeaturedMember {
  name: string
  kind: Recognition
  /** Square poster, 800×800 WebP under /public/members/. */
  poster: string
}

/** Members of the month and golden members, newest first (shown on the home page). */
export const featuredMembers: FeaturedMember[] = [
  { name: 'Fadi Hammassi', kind: 'month', poster: '/members/fadi-hammassi.webp' },
  { name: 'Safwen Bibeni', kind: 'month', poster: '/members/safwen-bibeni.webp' },
  { name: 'Omar Essefi', kind: 'golden', poster: '/members/omar-essefi.webp' },
  { name: 'Aziz Jaba', kind: 'golden', poster: '/members/aziz-jaba.webp' },
  { name: 'Ayoub Ben Younes', kind: 'golden', poster: '/members/ayoub-ben-younes.webp' },
]
