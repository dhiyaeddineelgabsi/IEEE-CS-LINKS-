import { useEffect, useState } from 'react'
import { FaArrowRight, FaRegCalendar, FaRegEnvelope } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { contactEmail } from '../data/links'
import { eventDayEnd, nextEvent, type NextEvent } from '../data/site'
import { useI18n } from '../i18n'
import { Countdown } from './NextEvent'
import GoldBeam from './GoldBeam'
import SectionTitle from './SectionTitle'

/** Milliseconds left, measured only after mount so SSR and hydration agree. */
function useRemaining(target: number) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const first = setTimeout(tick, 0)
    const id = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])
  return now === null ? null : target - now
}

const orangeText = 'bg-gradient-to-r from-cs-orange via-[#f5862a] to-[#f05a1a] bg-clip-text text-transparent'

/**
 * Top of the events page: the next event (`nextEvent` in data/site.ts) with a
 * live countdown, or "coming soon" when there is none. An event with a photo
 * gets a frosted glass card, with its date, place and countdown in a glass bar
 * below; one without stands
 * in a gold spotlight. Below it, an invitation to e-mail the chapter an idea.
 */
export default function UpcomingEvent() {
  const { t, lang } = useI18n()
  const target = nextEvent ? new Date(nextEvent.date).getTime() : NaN
  const ms = useRemaining(Number.isNaN(target) ? 0 : target)
  // shown until the end of the event's day; the countdown stops once it starts
  const dayEnd = nextEvent ? eventDayEnd(nextEvent) : NaN
  const live = nextEvent && !Number.isNaN(target) && (ms === null || target - ms < dayEnd)
  const mail = `mailto:${contactEmail}?subject=${encodeURIComponent(t.events.ideaSubject)}`
  const date = Number.isNaN(target) ? '' : new Intl.DateTimeFormat(lang, { dateStyle: 'full', timeStyle: 'short' }).format(target)

  return (
    <section aria-labelledby="upcoming-heading" className="flex flex-col gap-6">
      <SectionTitle id="upcoming-heading">{t.events.upcoming}</SectionTitle>

      {live && nextEvent?.image ? (
        <GlassEvent event={nextEvent} date={date} ms={ms} />
      ) : (
        <div className="relative">
          <GoldBeam topWidth="2.5rem" className="absolute -top-2 bottom-[18%] left-1/2 w-[min(40rem,95%)] -translate-x-1/2" />
          <div className="relative flex flex-col items-center gap-5 px-6 pb-4 pt-[clamp(9rem,18vw,12rem)] text-center text-fg sm:px-10">
            {live && nextEvent ? (
              <>
                <h3 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
                  <span className={orangeText}>{nextEvent.name}</span>
                </h3>
                {nextEvent.description && <p className="max-w-xl text-base text-muted">{nextEvent.description[lang]}</p>}
                <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-muted sm:text-base">
                  <span>{date}</span>
                  {nextEvent.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <IoLocationSharp aria-hidden="true" className="h-4 w-4 text-cs-orange" />
                      {nextEvent.location}
                    </span>
                  )}
                </p>
                {ms !== null && ms > 0 && (
                  <div className="w-full max-w-md">
                    <Countdown ms={ms} />
                  </div>
                )}
                {nextEvent.url && <RegisterButton url={nextEvent.url} />}
              </>
            ) : (
              <>
                <h3 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                  <span className={orangeText}>{t.events.tba}</span>
                </h3>
                <p className="max-w-md text-base text-muted">{t.events.tbaText}</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Ideas */}
      <div className="mx-auto mt-2 flex w-full max-w-xl flex-col items-center gap-4 border-t border-line pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-muted sm:text-base">{t.events.idea}</p>
        <a
          href={mail}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cs-orange/70 px-5 py-2.5 font-display text-sm font-bold text-fg transition-colors hover:bg-cs-orange hover:text-slate-900"
        >
          <FaRegEnvelope aria-hidden="true" className="h-3.5 w-3.5" />
          {t.events.ideaCta}
        </a>
      </div>
    </section>
  )
}

function RegisterButton({ url }: { url: string }) {
  const { t } = useI18n()
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-cs-orange px-6 py-3 font-display text-sm font-bold text-slate-900 transition-transform hover:-translate-y-0.5"
    >
      {t.events.register}
      <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

/**
 * The event as a frosted glass card (sharp photo, title, pitch) and a glass bar
 * below it with the date, place and countdown, straight on the page. Theme
 * tokens, so it follows light and dark mode.
 */
function GlassEvent({ event, date, ms }: { event: NextEvent; date: string; ms: number | null }) {
  const { t, lang } = useI18n()
  const img = event.image!
  // Frosted glass: a see-through gradient fill, a bright rim and top highlight,
  // and a strong backdrop blur over the coloured glows behind.
  const glass =
    'border border-white/70 bg-gradient-to-br from-white/65 to-white/25 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_30px_70px_-35px_rgba(0,30,60,0.45)] dark:border-white/15 dark:from-white/[0.13] dark:to-white/[0.03] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_30px_70px_-35px_rgba(0,0,0,0.8)]'

  return (
    <div className="relative isolate px-1 py-4 text-fg">
      {/* soft glows for the glass to frost: round and fading, no edges */}
      <span aria-hidden="true" className="absolute left-1/2 top-[18%] -z-10 h-64 w-64 -translate-x-[85%] rounded-full bg-cs-orange/45 blur-[80px] sm:h-80 sm:w-80" />
      <span aria-hidden="true" className="absolute left-1/2 top-[38%] -z-10 h-64 w-64 -translate-x-[10%] rounded-full bg-brand/40 blur-[80px] sm:h-80 sm:w-80" />
      <span aria-hidden="true" className="absolute left-1/2 bottom-0 -z-10 h-40 w-[min(40rem,90%)] -translate-x-1/2 rounded-full bg-cs-orange/25 blur-[70px]" />
      <figure className={`mx-auto w-full max-w-md rounded-[1.75rem] p-2.5 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.6)] ${glass}`}>
        <img
          src={img.src}
          alt={img.alt[lang]}
          width={img.width}
          height={img.height}
          className="aspect-[4/3] w-full rounded-[1.35rem] object-cover"
        />
        <figcaption className="px-3 pb-3 pt-4 text-center">
          <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
            <span className={orangeText}>{event.name}</span>
          </h3>
          {event.description && <p className="mt-1 text-muted">{event.description[lang]}</p>}
        </figcaption>
      </figure>

      <div className={`mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 rounded-[1.75rem] p-4 sm:flex-row sm:gap-6 sm:rounded-full sm:py-3 sm:pl-7 sm:pr-3 ${glass}`}>
        <div className="flex flex-1 flex-col items-center gap-1 text-sm sm:items-start">
          <span className="inline-flex items-center gap-2 font-semibold">
            <FaRegCalendar aria-hidden="true" className="h-3.5 w-3.5 text-cs-orange" />
            {date.charAt(0).toUpperCase() + date.slice(1)}
          </span>
          {event.location && (
            <span className="inline-flex items-center gap-2 text-muted">
              <IoLocationSharp aria-hidden="true" className="h-4 w-4 text-cs-orange" />
              {event.location}
            </span>
          )}
        </div>

        {ms !== null && ms > 0 && <GlassCountdown ms={ms} label={t.countdown} />}
        {event.url && <RegisterButton url={event.url} />}
      </div>
    </div>
  )
}

/** Compact countdown in a pill, like the "now playing" chip of a player bar. */
function GlassCountdown({ ms, label }: { ms: number; label: { label: string; days: string; hours: string; minutes: string; seconds: string } }) {
  const s = Math.floor(ms / 1000)
  const parts = [
    { value: Math.floor(s / 86400), unit: label.days },
    { value: Math.floor((s % 86400) / 3600), unit: label.hours },
    { value: Math.floor((s % 3600) / 60), unit: label.minutes },
    { value: s % 60, unit: label.seconds },
  ]
  return (
    <div role="timer" aria-label={label.label} className="flex items-center gap-1 rounded-full border border-white/50 bg-white/40 px-3 py-2 sm:gap-2 sm:px-4 dark:border-white/10 dark:bg-black/30">
      {parts.map(({ value, unit }, i) => (
        <div key={unit} className="flex items-center gap-1 sm:gap-2">
          {i > 0 && <span aria-hidden="true" className="text-subtle">:</span>}
          <span className="flex w-12 flex-col items-center leading-none">
            <span className="font-display text-xl font-bold tabular-nums text-fg">{String(value).padStart(2, '0')}</span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-subtle">{unit}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
