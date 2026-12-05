import { FaArrowRight, FaExternalLinkAlt, FaRegCalendar } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { hasDetail, seriesTitles, type EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'
import EventLinkWrapper from './EventLinkWrapper'

/**
 * Archive grid card in a frame: a tall photo, then the title, the place and the
 * date. On hover (or keyboard focus) the card flips to a short description of
 * the event on an orange back. Events without a photo get a quiet branded tile
 * with their year and type. Touch screens keep the front only.
 */
export default function ArchiveCard({ event }: { event: EventItem }) {
  const { t, lang } = useI18n()
  const place = event.online ? t.events.online : event.location?.split(',')[0]
  const date = formatEventDate(event.date, event.endDate, lang)
  const brief =
    event.summary?.[lang] ??
    [t.events.categories[event.category], event.series && seriesTitles[event.series], place].filter(Boolean).join(' · ')
  const internal = hasDetail(event)

  return (
    <EventLinkWrapper event={event} className="group block h-full [perspective:1200px] focus-visible:outline-none">
      <span className="grid h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] [@media(hover:hover)]:group-focus-visible:[transform:rotateY(180deg)]">
        {/* Front */}
        <span className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-2.5 shadow-sm [backface-visibility:hidden] [grid-area:1/1]">
          <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-[#071a2b]">
            {event.image ? (
              <img src={event.image} alt="" loading="lazy" width={400} height={500} className="h-full w-full object-cover" />
            ) : (
              <span className="flex h-full w-full flex-col justify-between bg-[linear-gradient(160deg,#0a2f4d_0%,#071a2b_55%,#04101c_100%)] p-4 text-white">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(143,208,247,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(143,208,247,0.12)_1px,transparent_1px)] [background-size:22px_22px]"
                />
                <span className="relative font-mono text-[10px] uppercase tracking-[0.25em] text-[#8fd0f7]">
                  {t.events.categories[event.category]}
                </span>
                <span className="relative font-display text-5xl font-extrabold leading-none tracking-tight text-white/90">
                  {event.date.slice(0, 4)}
                </span>
              </span>
            )}
          </span>

          <span className="flex flex-1 flex-col gap-1.5 px-1 pb-1">
            <span className="line-clamp-2 font-display text-sm font-bold leading-snug text-fg sm:text-base">{event.title}</span>
            <span className="mt-auto flex flex-col gap-1.5">
              {place && (
                <span className="flex items-center gap-1.5 text-xs text-subtle">
                  <IoLocationSharp aria-hidden="true" className="h-3 w-3 shrink-0" />
                  <span className="truncate">{place}</span>
                </span>
              )}
              <span className="flex items-center gap-1.5 text-xs text-subtle">
                <FaRegCalendar aria-hidden="true" className="h-3 w-3 shrink-0" />
                {date}
              </span>
            </span>
          </span>
        </span>

        {/* Back: brief description */}
        <span
          aria-hidden="true"
          className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-[#f5862a] bg-[linear-gradient(160deg,#ffb36b_0%,#faa41a_35%,#f05a1a_100%)] p-5 text-white shadow-[0_18px_40px_rgba(240,90,26,0.3)] [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)]"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/80">
            {t.events.categories[event.category]} · {event.date.slice(0, 4)}
          </span>
          <span className="font-display text-base font-extrabold leading-snug sm:text-lg">{event.title}</span>
          <span className="line-clamp-[8] text-sm font-medium leading-relaxed text-white/95">{brief}</span>
          <span className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 font-display text-xs font-bold text-[#c2410c]">
            {internal ? t.events.view : t.events.vtools}
            {internal ? <FaArrowRight className="h-2.5 w-2.5" /> : <FaExternalLinkAlt className="h-2.5 w-2.5" />}
          </span>
        </span>
      </span>
    </EventLinkWrapper>
  )
}
