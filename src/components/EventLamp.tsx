import type { ReactNode } from 'react'
import type { EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'

const shortName = (title: string) => title.split(/ — | – |: /)[0]

/**
 * A pendant lamp hanging under the carousel (after the "Find the idea" poster):
 * its cone of warm light names the event picked above, then widens onto the
 * detail spread (`children`). The lamp flickers back on at every change, so the
 * link between the carousel and the details is obvious.
 */
export default function EventLamp({ event, children }: { event: EventItem; children: ReactNode }) {
  const { t, lang } = useI18n()

  return (
    <section id="event-spotlight" aria-label={t.events.spotlight} className="relative -mt-6 scroll-mt-20">
      {/* cord + shade + bulb */}
      <div aria-hidden="true" className="relative z-10 mx-auto flex w-[min(15rem,60vw)] flex-col items-center">
        <span className="h-14 w-[5px] rounded-b bg-[#1a0d06] dark:bg-[#5a3a26]" />
        <svg viewBox="0 0 240 140" className="w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]">
          <path d="M8 128 C8 52 60 4 120 4 C180 4 232 52 232 128 Z" fill="#1a0d06" />
          <path d="M8 128 C8 52 60 4 120 4 C180 4 232 52 232 128" fill="none" stroke="rgba(255,190,120,0.35)" strokeWidth="3" />
          <rect x="4" y="124" width="232" height="10" rx="3" fill="#120904" />
        </svg>
        <span key={event.slug} className="lamp-bulb -mt-1 h-[clamp(2.4rem,9vw,3.6rem)] w-[clamp(4.8rem,18vw,7.2rem)] rounded-b-full bg-[#1a0d06] shadow-[0_10px_40px_10px_rgba(255,211,107,0.55)]" />
      </div>

      {/* cone of light: widens over the name, then spills onto the spread */}
      <div key={event.slug} className="lamp-cone relative -mt-[clamp(2.4rem,9vw,3.6rem)]">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-24 top-0 bg-gradient-to-b from-[#ffd36b] via-[#ffd36b]/90 to-[#ffd36b]/0 [clip-path:polygon(calc(50%-min(7.5rem,30vw)+0.5rem)_0,calc(50%+min(7.5rem,30vw)-0.5rem)_0,100%_100%,0_100%)]"
          >
            {/* paper grain */}
            <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:radial-gradient(rgba(90,40,10,0.5)_0.6px,transparent_0.8px)] [background-size:5px_5px]" />
          </div>

          <div className="relative flex flex-col items-center px-4 pb-14 pt-[clamp(5rem,11vw,7rem)] text-center text-[#2a0f08]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] opacity-70">{t.events.showing}</p>
            <p className="mt-2 max-w-[min(34rem,80vw)] text-balance font-display text-[clamp(1.75rem,4.8vw,3.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
              {shortName(event.title)}
            </p>
            <p className="mt-3 font-display text-sm font-bold uppercase tracking-wide opacity-80">
              {formatEventDate(event.date, event.endDate, lang)}
            </p>
          </div>
        </div>

        <div className="relative">{children}</div>
      </div>
    </section>
  )
}
