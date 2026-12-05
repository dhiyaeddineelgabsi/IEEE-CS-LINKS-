import { useEffect, useState } from 'react'
import { FaArrowRight, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { socialLinks, type SocialPlatform } from '../data/links'
import { nextEvent } from '../data/site'
import { useI18n } from '../i18n'
import { Countdown } from './NextEvent'

const icons: Record<SocialPlatform, typeof FaInstagram> = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
}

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
 * Top of the events page: the next event under a stage spotlight, with a live
 * countdown (`nextEvent` in data/site.ts). With no date set (or once it has
 * passed) it becomes a "coming soon" teaser pointing to the social accounts.
 */
export default function UpcomingEvent() {
  const { t, lang } = useI18n()
  const target = nextEvent ? new Date(nextEvent.date).getTime() : NaN
  const ms = useRemaining(Number.isNaN(target) ? 0 : target)
  const live = nextEvent && !Number.isNaN(target) && (ms === null || ms > 0)

  return (
    <section aria-labelledby="upcoming-heading" className="relative overflow-hidden rounded-3xl bg-[#140904] text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      {nextEvent?.image && live && (
        <img src={nextEvent.image} alt="" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover opacity-35" />
      )}
      {/* stage light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="beam-sway absolute left-1/2 top-0 h-full w-[46rem] bg-[conic-gradient(from_160deg_at_50%_0%,transparent_0deg,rgba(255,200,140,0.55)_16deg,rgba(240,90,26,0.35)_30deg,transparent_44deg)] blur-md [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(240,90,26,0.45),transparent_60%)]" />
      </div>

      <div className="relative flex flex-col items-center gap-5 px-6 py-12 text-center sm:px-10 sm:py-16">
        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#ffd2a8]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cs-orange opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cs-orange" />
          </span>
          {t.events.upcoming}
        </p>

        {live && nextEvent ? (
          <>
            <h2 id="upcoming-heading" className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              {nextEvent.name}
            </h2>
            {nextEvent.description && <p className="max-w-xl text-base text-white/85">{nextEvent.description[lang]}</p>}
            <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-display text-sm font-bold uppercase tracking-wide text-white/90 sm:text-base">
              <span>{new Intl.DateTimeFormat(lang, { dateStyle: 'full', timeStyle: 'short' }).format(target)}</span>
              {nextEvent.location && (
                <span className="inline-flex items-center gap-1.5">
                  <IoLocationSharp aria-hidden="true" className="h-4 w-4 text-cs-orange" />
                  {nextEvent.location}
                </span>
              )}
            </p>
            {ms !== null && (
              <div className="w-full max-w-md [&_.bg-surface-2]:bg-white/10 [&_.text-fg]:text-white [&_.text-subtle]:text-white/60">
                <Countdown ms={ms} />
              </div>
            )}
            {nextEvent.url && (
              <a
                href={nextEvent.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-[#c2410c] transition-transform hover:-translate-y-0.5"
              >
                {t.events.register}
                <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </a>
            )}
          </>
        ) : (
          <>
            <h2 id="upcoming-heading" className="max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-b from-white to-[#ffc78f] bg-clip-text text-transparent">{t.events.tba}</span>
            </h2>
            <p className="max-w-md text-base text-white/80">{t.events.tbaText}</p>
            <ul className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = icons[link.platform]
                return (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} — ${link.handle}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg text-[#140904] transition-all hover:-translate-y-0.5 hover:bg-cs-orange"
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
