import { events, hasDetail } from './data/events'
import { workshops } from './data/workshops'

export const langs = ['fr', 'en'] as const

/** Language-less paths of every indexable page (used for prerender + sitemap). */
export const pages: string[] = [
  '/',
  '/events',
  '/events/archive',
  '/workshops',
  '/projects',
  '/team',
  '/about',
  '/achievements',
  ...events.filter(hasDetail).map((ev) => `/events/${ev.slug}`),
  ...workshops.map((w) => `/workshop/${w.id}`),
]

export const routes = langs.flatMap((lang) => pages.map((p) => `/${lang}${p === '/' ? '' : p}`))
