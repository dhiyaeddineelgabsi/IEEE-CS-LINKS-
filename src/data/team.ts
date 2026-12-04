import type { Localized } from '../i18n'

export type RoleKey = 'chair' | 'vice-chair' | 'treasurer' | 'secretary' | 'webmaster' | 'advisor'

export interface TeamMember {
  name: string
  role: Localized
  /** Used for the generic role description shown in the profile card. */
  roleKey: RoleKey
  photo: string
  /** Public profile URLs only, when the member agrees to share them. */
  github?: string
  linkedin?: string
  /** Optional short bio; the role description is shown otherwise. */
  bio?: Localized
  /** Fun side of the card: nickname and a fun fact (only when the member wants it public). */
  nickname?: string
  fun?: Localized
}

export interface Board {
  mandate: number
  members: TeamMember[]
}

/**
 * Boards by mandate, newest first. Public data only: no phone numbers, IEEE IDs or personal e-mails.
 * TODO(board): add each member's GitHub / LinkedIn, nickname + fun fact, and the previous mandates
 * (photos in /public/team/<year>/).
 */
export const boards: Board[] = [
  {
    mandate: 2026,
    members: [
      {
        name: 'Dhiya Eddine El Gabsi',
        role: { fr: 'Chair', en: 'Chair' },
        roleKey: 'chair',
        photo: '/team/chair.webp',
        github: 'https://github.com/dhiyaeddineelgabsi',
      },
      { name: 'Maram Hammami', role: { fr: 'Vice-chair', en: 'Vice-chair' }, roleKey: 'vice-chair', photo: '/team/vice-chair.webp' },
      { name: 'Mouadh Zitouni', role: { fr: 'Trésorier', en: 'Treasurer' }, roleKey: 'treasurer', photo: '/team/treasurer.webp' },
      { name: 'Nour Zouari', role: { fr: 'Secrétaire générale', en: 'General Secretary' }, roleKey: 'secretary', photo: '/team/secretary.webp' },
      { name: 'Mohamed Ridha Charrad', role: { fr: 'Webmaster', en: 'Webmaster' }, roleKey: 'webmaster', photo: '/team/webmaster.webp' },
      { name: 'Meriem Kassar', role: { fr: 'Conseillère', en: 'Advisor' }, roleKey: 'advisor', photo: '/team/advisor.webp' },
    ],
  },
]

/** Current board (kept for existing imports). */
export const mandate = boards[0].mandate
export const team = boards[0].members

/** Short deterministic badge ID, e.g. `CS26-7CF8`. */
export function badgeId(name: string, year: number) {
  let h = 2166136261
  for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return `CS${String(year).slice(2)}-${(h >>> 0).toString(16).slice(0, 4).toUpperCase().padStart(4, '0')}`
}
