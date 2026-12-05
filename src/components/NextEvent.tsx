import { useEffect, useState } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { eventDayEnd, nextEvent, type NextEvent as NextEventData } from '../data/site'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

export function Countdown({ ms }: { ms: number }) {
  const { t } = useI18n()
  const s = Math.floor(ms / 1000)
  const parts = [
    { value: Math.floor(s / 86400), label: t.countdown.days },
    { value: Math.floor((s % 86400) / 3600), label: t.countdown.hours },
    { value: Math.floor((s % 3600) / 60), label: t.countdown.minutes },
    { value: s % 60, label: t.countdown.seconds },
  ]

  return (
    <div role="timer" aria-label={t.countdown.label} className="grid grid-cols-4 gap-3">
      {parts.map(({ value, label }) => (
        <div key={label} className="rounded-xl bg-surface-2 px-2 py-3 text-center">
          <span className="block font-display text-2xl font-extrabold tabular-nums text-fg sm:text-3xl">
            {String(value).padStart(2, '0')}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-subtle">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function NextEvent() {
  return nextEvent ? <NextEventSection event={nextEvent} /> : null
}

function NextEventSection({ event }: { event: NextEventData }) {
  const { t, lang } = useI18n()
  const target = new Date(event.date).getTime()
  const now = useNow()
  // shown until the end of the event's day; the countdown stops once it starts
  if (Number.isNaN(target) || now >= eventDayEnd(event)) return null
  const ms = Math.max(0, target - now)

  const date = new Intl.DateTimeFormat(lang, {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(target)

  return (
    <section aria-labelledby="next-event-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="next-event-heading">{t.home.nextEvent}</SectionTitle>

      <div className="grid gap-6 frame p-6 md:grid-cols-2 md:items-center md:p-8">
        <div>
          <h3 className="font-display text-xl font-extrabold sm:text-2xl">
            <span className="bg-gradient-to-r from-cs-orange via-[#f5862a] to-[#f05a1a] bg-clip-text text-transparent">{event.name}</span>
          </h3>
          <p className="mt-2 text-sm text-muted">{date}</p>
          {event.location && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <IoLocationSharp aria-hidden="true" className="h-4 w-4 text-brand" />
              {event.location}
            </p>
          )}
          {event.url && (
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-solid px-5 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-[#00497a]"
            >
              {t.countdown.details}
              <FaArrowRight aria-hidden="true" className="h-3 w-3" />
            </a>
          )}
        </div>
        {ms > 0 && <Countdown ms={ms} />}
      </div>
    </section>
  )
}
