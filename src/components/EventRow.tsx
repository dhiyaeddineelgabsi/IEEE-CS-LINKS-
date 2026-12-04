import { FaExternalLinkAlt } from 'react-icons/fa'
import { hasDetail, seriesTitles, type EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'
import CategoryBadge from './CategoryBadge'
import EventLinkWrapper from './EventLinkWrapper'

export default function EventRow({ event }: { event: EventItem }) {
  const { lang, t } = useI18n()
  const external = !hasDetail(event) && Boolean(event.vtools)

  return (
    <EventLinkWrapper
      event={event}
      className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-3 transition-colors duration-200 hover:border-brand sm:p-4"
    >
      {event.image && (
        <img
          src={event.image}
          alt=""
          loading="lazy"
          width={96}
          height={64}
          className="hidden h-16 w-24 shrink-0 rounded-lg object-cover sm:block"
        />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-display font-bold leading-snug text-fg">{event.title}</span>
        <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-subtle">
          <CategoryBadge category={event.category} />
          <span>{formatEventDate(event.date, event.endDate, lang)}</span>
          {event.series && event.series !== 'ieeextreme' && (
            <span className="hidden md:inline">{seriesTitles[event.series]}</span>
          )}
        </span>
      </span>
      {external && (
        <FaExternalLinkAlt
          aria-label={t.events.vtools}
          className="h-3.5 w-3.5 shrink-0 text-subtle/60 transition-colors group-hover:text-brand"
        />
      )}
    </EventLinkWrapper>
  )
}
