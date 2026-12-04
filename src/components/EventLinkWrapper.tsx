import { Link } from 'react-router-dom'
import { hasDetail, vtoolsUrl, type EventItem } from '../data/events'
import { useI18n } from '../i18n'

/** Internal link when the event has a detail page, external vTools link otherwise. */
export default function EventLinkWrapper({
  event,
  className,
  children,
}: {
  event: EventItem
  className?: string
  children: React.ReactNode
}) {
  const { path } = useI18n()

  if (hasDetail(event)) {
    return (
      <Link to={path(`/events/${event.slug}`)} className={className}>
        {children}
      </Link>
    )
  }
  if (event.vtools) {
    return (
      <a href={vtoolsUrl(event.vtools)} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return <div className={className}>{children}</div>
}
