import { useEffect, useState } from 'react'
import { FaArrowRight, FaRegEnvelope } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { contactEmail } from '../data/links'
import { eventDayEnd, nextEvent } from '../data/site'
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

/**
 * Top of the events page: the next event standing in a gold spotlight, with a
 * live countdown (`nextEvent` in data/site.ts), or "coming soon" when no date
 * is set. Below it, an invitation to e-mail the chapter an idea to build. No
 * panel behind it, so it melts into the page in both themes.
 */
export default function UpcomingEvent() {
  const { t, lang } = useI18n()
  const target = nextEvent ? new Date(nextEvent.date).getTime() : NaN
  const ms = useRemaining(Number.isNaN(target) ? 0 : target)
  // shown until the end of the event's day; the countdown stops once it starts
  const dayEnd = nextEvent ? eventDayEnd(nextEvent) : NaN
  const live = nextEvent && !Number.isNaN(target) && (ms === null || target - ms < dayEnd)
  const mail = `mailto:${contactEmail}?subject=${encodeURIComponent(t.events.ideaSubject)}`

  return (
    <section aria-labelledby="upcoming-heading" className="flex flex-col gap-6">
      <SectionTitle id="upcoming-heading">{t.events.upcoming}</SectionTitle>

      <div className="relative">
      <GoldBeam topWidth="2.5rem" className="absolute -top-2 bottom-[34%] left-1/2 w-[min(40rem,95%)] -translate-x-1/2" />

      <div className="relative flex flex-col items-center gap-5 px-6 pb-10 pt-[clamp(9rem,18vw,12rem)] text-center text-fg sm:px-10">
        {live && nextEvent ? (
          <>
            <h3 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-cs-orange via-[#f5862a] to-[#f05a1a] bg-clip-text text-transparent">{nextEvent.name}</span>
            </h3>
            {nextEvent.description && <p className="max-w-xl text-base text-muted">{nextEvent.description[lang]}</p>}

            {/* With a photo: photo and details side by side (stacked on phones); without, everything stays centred. */}
            <div className={nextEvent.image ? 'mt-2 grid w-full max-w-5xl items-center gap-8 md:grid-cols-[1.15fr_1fr]' : 'contents'}>
              {nextEvent.image && (
                <figure className="rounded-[1.4rem] bg-gradient-to-br from-cs-orange to-[#f05a1a] p-1 shadow-[0_24px_60px_-28px_rgba(255,166,0,0.7)]">
                  <img
                    src={nextEvent.image.src}
                    alt={nextEvent.image.alt[lang]}
                    width={nextEvent.image.width}
                    height={nextEvent.image.height}
                    className="aspect-[16/9] w-full rounded-[1.15rem] object-cover"
                  />
                </figure>
              )}
              <div className={`flex flex-col items-center gap-5 ${nextEvent.image ? 'md:items-start md:text-left' : ''}`}>
                <p
                  className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-muted sm:text-base ${nextEvent.image ? 'md:flex-col md:items-start md:gap-y-2 md:text-lg md:text-fg' : ''}`}
                >
                  <span className="first-letter:uppercase">{new Intl.DateTimeFormat(lang, { dateStyle: 'full', timeStyle: 'short' }).format(target)}</span>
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
                {nextEvent.url && (
                  <a
                    href={nextEvent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-6 py-3 font-display text-sm font-bold text-slate-900 transition-transform hover:-translate-y-0.5"
                  >
                    {t.events.register}
                    <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <h3 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-cs-orange via-[#f5862a] to-[#f05a1a] bg-clip-text text-transparent">{t.events.tba}</span>
            </h3>
            <p className="max-w-md text-base text-muted">{t.events.tbaText}</p>
          </>
        )}

        {/* Ideas */}
        <div className="mt-6 flex w-full max-w-xl flex-col items-center gap-4 border-t border-line pt-8 sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-muted sm:text-base">{t.events.idea}</p>
          <a
            href={mail}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cs-orange/70 px-5 py-2.5 font-display text-sm font-bold text-fg transition-colors hover:bg-cs-orange hover:text-slate-900"
          >
            <FaRegEnvelope aria-hidden="true" className="h-3.5 w-3.5" />
            {t.events.ideaCta}
          </a>
        </div>
      </div>
      </div>
    </section>
  )
}
