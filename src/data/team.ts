import type { Localized } from '../i18n'

export interface TeamMember {
  name: string
  role: Localized
  photo: string
}

/** 2026 mandate. Public data only: no phone numbers, IEEE IDs or personal e-mails. */
export const team: TeamMember[] = [
  { name: 'Dhiya Eddine El Gabsi', role: { fr: 'Chair', en: 'Chair' }, photo: '/team/chair.webp' },
  { name: 'Maram Hammemi', role: { fr: 'Vice-chair', en: 'Vice-chair' }, photo: '/team/vice-chair.webp' },
  { name: 'Mouadh Zitouni', role: { fr: 'Trésorier', en: 'Treasurer' }, photo: '/team/treasurer.webp' },
  { name: 'Nour Zouari', role: { fr: 'Secrétaire générale', en: 'General Secretary' }, photo: '/team/secretary.webp' },
  { name: 'Mohamed Ridha Charrad', role: { fr: 'Webmaster', en: 'Webmaster' }, photo: '/team/webmaster.webp' },
  { name: 'Mariem Kassar', role: { fr: 'Conseillère', en: 'Advisor' }, photo: '/team/advisor.webp' },
]

export const mandate = 2026
