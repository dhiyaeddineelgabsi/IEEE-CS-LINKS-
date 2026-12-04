import { Link, Navigate, useParams } from 'react-router-dom'
import { FaArrowLeft, FaCalendarAlt, FaExternalLinkAlt, FaUsers } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import CategoryBadge from '../components/CategoryBadge'
import SectionTitle from '../components/SectionTitle'
import { findEvent, hasDetail, seriesTitles, vtoolsUrl } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'

export default function EventDetail() {
  const { slug } = useParams()
  const { lang, t, path } = useI18n()
  const event = findEvent(slug)

  if (!event || !hasDetail(event)) return <Navigate to={path('/events')} replace />

  return (
    <article className="flex flex-col gap-8">
      <Link
        to={path('/events')}
        className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted shadow-sm transition-all duration-200 hover:border-brand hover:text-brand"
      >
        <FaArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
        {t.events.back}
      </Link>

      {event.image && (
        <img
          src={event.image}
          alt=""
          width={1600}
          height={900}
          className="aspect-video w-full rounded-3xl border border-line object-cover shadow-[0_10px_35px_rgba(0,98,155,0.12)]"
        />
      )}

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={event.category} />
          {event.series && (
            <span className="text-xs font-medium text-subtle">
              {t.events.series} · {seriesTitles[event.series]}
            </span>
          )}
        </div>
        <h1 className="font-display text-2xl font-extrabold leading-tight text-fg sm:text-4xl">{event.title}</h1>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-2">
            <FaCalendarAlt aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
            {formatEventDate(event.date, event.endDate, lang)}
          </li>
          {(event.location || event.online) && (
            <li className="inline-flex items-center gap-2">
              <IoLocationSharp aria-hidden="true" className="h-4 w-4 text-brand" />
              {event.online ? t.events.online : event.location}
            </li>
          )}
          {event.attendees && (
            <li className="inline-flex items-center gap-2">
              <FaUsers aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
              {event.attendeesApprox ? '≈ ' : ''}
              {event.attendees} {t.events.attendees}
            </li>
          )}
        </ul>
      </header>

      <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-base leading-relaxed text-muted">{event.summary?.[lang]}</p>
        {event.impact && (
          <>
            <h2 className="mt-6 font-display text-sm font-bold uppercase tracking-[0.18em] text-subtle">
              {t.events.impact}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted">{event.impact[lang]}</p>
          </>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {event.workshopId && (
            <Link
              to={path(`/workshop/${event.workshopId}`)}
              className="inline-flex items-center gap-2 rounded-full bg-brand-solid px-5 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-[#00497a]"
            >
              {t.events.resources}
            </Link>
          )}
          {event.vtools && (
            <a
              href={vtoolsUrl(event.vtools)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-display text-sm font-bold text-brand transition-colors hover:border-brand"
            >
              {t.events.vtools}
              <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {event.gallery && event.gallery.length > 0 && (
        <section aria-labelledby="gallery-heading" className="flex flex-col gap-4">
          <SectionTitle id="gallery-heading">{t.events.gallery}</SectionTitle>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {event.gallery.map((src) => (
              <li key={src} className="overflow-hidden rounded-2xl border border-line bg-surface-2">
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="aspect-video w-full object-cover"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
