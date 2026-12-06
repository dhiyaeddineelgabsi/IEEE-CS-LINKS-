import type { Localized } from '../i18n'

export type RoleKey = 'chair' | 'vice-chair' | 'treasurer' | 'secretary' | 'webmaster' | 'advisor' | 'contributor'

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
        funPhoto: '/team/chair-fun.webp',
        github: 'https://github.com/dhiyaeddineelgabsi',
        linkedin: 'https://www.linkedin.com/in/dhiya-eddine-el-gabsi-251003389/',
        nickname: 'el houkouma',
      },
      {
        name: 'Maram Hammami',
        role: { fr: 'Vice-chair', en: 'Vice-chair' },
        roleKey: 'vice-chair',
        photo: '/team/vice-chair.webp',
        funPhoto: '/team/vice-chair-fun.webp',
        github: 'https://github.com/maramhammami-svg',
        linkedin: 'https://www.linkedin.com/in/maram-hammami-7589a8391/',
        nickname: 'madame l vice',
      },
      {
        name: 'Mouadh Zitouni',
        role: { fr: 'Trésorier', en: 'Treasurer' },
        roleKey: 'treasurer',
        photo: '/team/treasurer.webp',
        funPhoto: '/team/treasurer-fun.webp',
        linkedin: 'https://www.linkedin.com/in/mouadh-zitouni-494848396/',
        nickname: 'si l tresorier',
      },
      {
        name: 'Nour Zouari',
        role: { fr: 'Secrétaire générale', en: 'General Secretary' },
        roleKey: 'secretary',
        photo: '/team/secretary.webp',
        funPhoto: '/team/secretary-fun.webp',
        linkedin: 'https://www.linkedin.com/in/nour-zouari-062113287/',
        nickname: 'madame l secretaire',
      },
      {
        name: 'Mohamed Ridha Charrad',
        role: { fr: 'Webmaster', en: 'Webmaster' },
        roleKey: 'webmaster',
        photo: '/team/webmaster.webp',
        linkedin: 'https://www.linkedin.com/in/med-ridha-charrad-168650196/',
        nickname: 'si l webmaster',
      },
      { name: 'Meriem Kassar', role: { fr: 'Conseillère', en: 'Advisor' }, roleKey: 'advisor', photo: '/team/advisor.webp', linkedin: 'https://www.linkedin.com/in/meriem-kassar-4b58202/' },
      {
        name: 'Mohamed Aziz Bedoui',
        role: { fr: 'Contributeur distingué', en: 'Distinguished contributor' },
        roleKey: 'contributor',
        photo: '/team/contributor-aziz.webp',
        linkedin: 'https://www.linkedin.com/in/mohamed-aziz-bedoui-484b7a382/',
      },
    ],
  },
]

/** Current board (kept for existing imports). */
export const mandate = boards[0].mandate
export const team = boards[0].members
