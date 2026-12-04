import { FaCalendarAlt, FaUsers } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import type { EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'
import CategoryBadge from './CategoryBadge'
import EventLinkWrapper from './EventLinkWrapper'

export default function EventCard({ event, priority = false }: { event: EventItem; priority?: boolean }) {
  const { lang, t } = useI18n()

  return (
    <EventLinkWrapper
      event={event}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_12px_28px_rgba(0,98,155,0.14)]"
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-surface-2">
        {event.image ? (
          <img
            src={event.image}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            width={1600}
            height={900}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#002a45] to-brand-solid text-white/80">
            <FaCalendarAlt aria-hidden="true" className="h-8 w-8" />
          </span>
        )}
      </span>

      <span className="flex flex-1 flex-col gap-2 p-4">
        <span>
          <CategoryBadge category={event.category} />
        </span>
        <span className="font-display font-bold leading-snug text-fg">{event.title}</span>
        <span className="mt-auto flex flex-col gap-1 pt-1 text-xs text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <FaCalendarAlt aria-hidden="true" className="h-3 w-3" />
            {formatEventDate(event.date, event.endDate, lang)}
          </span>
          {(event.location || event.online) && (
            <span className="inline-flex items-center gap-1.5">
              <IoLocationSharp aria-hidden="true" className="h-3.5 w-3.5" />
              {event.online ? t.events.online : event.location}
            </span>
          )}
          {event.attendees && (
            <span className="inline-flex items-center gap-1.5">
              <FaUsers aria-hidden="true" className="h-3 w-3" />
              {event.attendeesApprox ? '≈ ' : ''}
              {event.attendees} {t.events.attendees}
            </span>
          )}
        </span>
      </span>
    </EventLinkWrapper>
  )
}
