import { FaArrowRight } from 'react-icons/fa'
import { seriesTitles, type EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'
import EventLinkWrapper from './EventLinkWrapper'

/** Short display name: "AWS & AI Essentials — Session 3" → "AWS & AI Essentials". */
const shortName = (title: string) => title.split(/ — | – |: /)[0]

/** Small "+" register mark where the guide lines cross. */
function Cross({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="currentColor" />
    </svg>
  )
}

/**
 * Festival-poster spread for the event picked in the arc: an orange panel with
 * the pitch, a tall photo, a white-to-orange panel with the figures, then a wide
 * photo with the event's name set huge across it. Thin guide lines and "+"
 * register marks run across the whole spread. Re-keyed on every change so it
 * animates in.
 */
export default function EventSpotlight({ event }: { event: EventItem }) {
  const { t, lang } = useI18n()
  const name = shortName(event.title)
  const wide = event.gallery?.[0] ?? event.image
  const pitch = event.summary?.[lang]
  const facts = [
    formatEventDate(event.date, event.endDate, lang),
    event.attendees ? `${event.attendeesApprox ? '~' : ''}${event.attendees} ${t.events.attendees}` : null,
    event.online ? t.events.online : event.location?.split(',')[0],
    event.series && event.series !== 'ieeextreme' ? seriesTitles[event.series] : null,
  ].filter(Boolean) as string[]

  return (
    <article key={event.slug} aria-labelledby="spotlight-title" className="spotlight-in relative overflow-hidden rounded-2xl text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <div className="grid md:grid-cols-[1.15fr_0.75fr_1fr]">
        {/* Pitch */}
        <div className="relative flex min-h-[20rem] flex-col items-end justify-end gap-4 bg-[linear-gradient(135deg,#ffb36b_0%,#faa41a_30%,#f05a1a_100%)] p-8 text-right sm:p-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80">
            {t.events.spotlight} · {t.events.categories[event.category]}
          </p>
          <h2 id="spotlight-title" className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
            {name}
          </h2>
          {pitch && <p className="line-clamp-6 max-w-sm text-base font-semibold leading-snug text-white/95">{pitch}</p>}
          <EventLinkWrapper
            event={event}
            className="group mt-1 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold text-[#c2410c] transition-transform hover:-translate-y-0.5"
          >
            {t.events.view}
            <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </EventLinkWrapper>
        </div>

        {/* Tall photo */}
        <div className="relative min-h-[18rem] bg-[#1a0d06]">
          <img src={event.image} alt="" width={600} height={800} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>

        {/* Figures */}
        <div className="relative flex min-h-[16rem] flex-col justify-end bg-[linear-gradient(225deg,#f05a1a_0%,#ffb36b_28%,#fff4ea_62%,#ffffff_100%)] p-8 sm:p-10">
          <ul className="flex flex-col gap-1 font-display text-xl font-bold leading-snug text-[#e2520f] sm:text-2xl">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Wide photo with the name set huge */}
      <div className="relative h-[clamp(16rem,38vw,26rem)] overflow-hidden bg-[#1a0d06]">
        {wide && <img src={wide} alt="" width={1600} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#3a1406]/70 via-[#3a1406]/20 to-[#3a1406]/80" />

        {/* repeating label strip */}
        <div aria-hidden="true" className="absolute inset-x-[6%] top-[12%] flex items-center gap-3 overflow-hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="flex shrink-0 items-center gap-3">
              {name}
              <span className="h-px w-16 bg-white/50" />
            </span>
          ))}
        </div>

        <p className="absolute left-[8%] top-[22%] max-w-[16rem] font-display text-lg font-bold leading-snug sm:text-xl">
          {t.events.categories[event.category]}
        </p>
        <div className="absolute inset-x-[8%] bottom-[34%] flex justify-between gap-4 font-display text-sm font-bold sm:text-lg">
          <span>{event.online ? t.events.online : (event.location?.split(',').slice(-1)[0]?.trim() ?? 'ENIT')}</span>
          <span>{event.date.slice(0, 4)}</span>
        </div>

        {/* giant name, sliding slowly when it is wider than the frame */}
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-[0.18em] overflow-hidden font-display text-[clamp(4rem,13vw,10rem)] font-extrabold leading-none tracking-tight text-white/75 mix-blend-screen">
          <div className="spotlight-marquee flex w-max gap-[0.5em] whitespace-nowrap">
            <span>{name}</span>
            <span>{name}</span>
          </div>
        </div>
      </div>

      {/* Guide lines + register marks over the whole spread */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white/80">
        <span className="absolute inset-x-0 top-8 h-px bg-white/35" />
        <span className="absolute inset-y-0 left-[6%] w-px bg-white/30" />
        <span className="absolute inset-y-0 right-[6%] w-px bg-white/30" />
        <span className="absolute inset-x-0 bottom-[clamp(16rem,38vw,26rem)] h-px bg-white/35" />
        <span className="absolute inset-x-0 bottom-[calc(clamp(16rem,38vw,26rem)*0.3)] h-px bg-white/30" />
        <Cross className="left-[6%] top-8" />
        <Cross className="left-[94%] top-8" />
        <Cross className="left-[6%] top-[calc(100%-clamp(16rem,38vw,26rem))]" />
        <Cross className="left-[94%] top-[calc(100%-clamp(16rem,38vw,26rem))]" />
        <Cross className="left-[6%] top-[calc(100%-clamp(16rem,38vw,26rem)*0.3)]" />
        <Cross className="left-[94%] top-[calc(100%-clamp(16rem,38vw,26rem)*0.3)]" />
      </div>
    </article>
  )
}
