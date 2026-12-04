import type { Lang } from '../i18n'

const parse = (iso: string) => new Date(`${iso}T12:00:00`)

export function formatEventDate(date: string, endDate: string | undefined, lang: Lang, withYear = true) {
  const start = parse(date)
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', ...(withYear ? { year: 'numeric' } : {}) }
  if (!endDate || endDate === date) return new Intl.DateTimeFormat(lang, opts).format(start)
  const end = parse(endDate)
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    const month = new Intl.DateTimeFormat(lang, { month: 'long', ...(withYear ? { year: 'numeric' } : {}) }).format(end)
    return `${start.getDate()}–${end.getDate()} ${month}`
  }
  return `${new Intl.DateTimeFormat(lang, opts).format(start)} – ${new Intl.DateTimeFormat(lang, opts).format(end)}`
}
