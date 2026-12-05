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
  /** Fun side of the card: nickname (only when the member wants it public). */
  nickname?: string
  /** Casual photo shown on the back of the card. */
  funPhoto?: string
}

export interface Board {
  mandate: number
  members: TeamMember[]
}

/**
 * Boards by mandate, newest first. Public data only: no phone numbers, IEEE IDs or personal e-mails.
 * TODO(board): add each member's GitHub / LinkedIn, nickname, and the previous mandates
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
        nickname: 'el houkouma',
      },
      {
        name: 'Maram Hammami',
        role: { fr: 'Vice-chair', en: 'Vice-chair' },
        roleKey: 'vice-chair',
        photo: '/team/vice-chair.webp',
        funPhoto: '/team/vice-chair-fun.webp',
        nickname: 'madame l vice',
      },
      {
        name: 'Mouadh Zitouni',
        role: { fr: 'Trésorier', en: 'Treasurer' },
        roleKey: 'treasurer',
        photo: '/team/treasurer.webp',
        funPhoto: '/team/treasurer-fun.webp',
        nickname: 'si l tresorier',
      },
      {
        name: 'Nour Zouari',
        role: { fr: 'Secrétaire générale', en: 'General Secretary' },
        roleKey: 'secretary',
        photo: '/team/secretary.webp',
        nickname: 'madame l secretaire',
      },
      {
        name: 'Mohamed Ridha Charrad',
        role: { fr: 'Webmaster', en: 'Webmaster' },
        roleKey: 'webmaster',
        photo: '/team/webmaster.webp',
        nickname: 'si l webmaster',
      },
      { name: 'Meriem Kassar', role: { fr: 'Conseillère', en: 'Advisor' }, roleKey: 'advisor', photo: '/team/advisor.webp' },
    ],
  },
]

/** Current board (kept for existing imports). */
export const mandate = boards[0].mandate
export const team = boards[0].members
