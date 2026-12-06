import type { Localized } from '../i18n'
import { events } from './events'

export interface Stat {
  value: number
  suffix?: string
  label: Localized
}

export interface NextEvent {
  name: string
  /** ISO date, e.g. `2026-12-19T09:00:00+01:00`. */
  date: string
  location?: string
  url?: string
  /** Optional photo/poster under /public (WebP, ≤1600 px), shown beside the details on the events page. */
  image?: { src: string; width: number; height: number; alt: Localized }
  /** Optional one-line pitch, shown on the events page. */
  description?: Localized
}

/**
 * End of the event's day (23:59:59 in the event's own UTC offset): the event
 * stays on the site until then, after which the "coming soon" text comes back.
 */
export function eventDayEnd(ev: NextEvent): number {
  const offset = ev.date.slice(19) // e.g. "+01:00" ("" for a local time)
  return new Date(`${ev.date.slice(0, 10)}T23:59:59${offset}`).getTime()
}

/**
 * Set to an event to display the "Next event" countdown; `null` hides the section.
 * It disappears by itself the day after the event, so it can be left in place.
 */
export const nextEvent: NextEvent | null = {
  name: 'Visite du data center Dataxion',
  date: '2026-12-09T14:00:00+01:00',
  location: 'Dataxion',
  description: { fr: 'Participation gratuite.', en: 'Free to attend.' },
  image: {
    src: '/events/upcoming/dataxion.webp',
    width: 1401,
    height: 793,
    alt: { fr: 'Le bâtiment du data center Dataxion', en: 'The Dataxion data center building' },
  },
}

/** IEEE Computer Society members of the branch, from the 2025-26 activity report. */
const csMembers = 101

/** First day of the current board's mandate (the 2026 mandate started in November 2025). */
export const mandateStart = '2025-11-01'

const firstYear = Math.min(...events.map((ev) => Number(ev.date.slice(0, 4))))
const lastYear = Math.max(...events.map((ev) => Number(ev.date.slice(0, 4))))

/** Participants declared in vTools reports for the latest mandate (partial: not every event reports a count). */
const recentAttendees = events
  .filter((ev) => ev.date >= mandateStart && ev.attendees)
  .reduce((sum, ev) => sum + (ev.attendees ?? 0), 0)

/** All figures are derived from the catalogue or the activity report; the section hides itself with fewer than 2. */
export const stats: Stat[] = [
  { value: events.length, suffix: '+', label: { fr: 'événements depuis ' + firstYear, en: 'events since ' + firstYear } },
  { value: lastYear - firstYear, suffix: '+', label: { fr: 'ans d’activité', en: 'years of activity' } },
  { value: recentAttendees, suffix: '+', label: { fr: 'participations (mandat 2025-26)', en: 'attendances (2025-26 mandate)' } },
  { value: csMembers, label: { fr: 'membres IEEE CS', en: 'IEEE CS members' } },
]
