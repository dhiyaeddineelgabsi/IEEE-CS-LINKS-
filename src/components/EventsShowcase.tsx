import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { sortedEvents, type EventItem } from '../data/events'
import { useI18n } from '../i18n'
import EventCard from './EventCard'
import Carousel from './Carousel'
import SectionTitle from './SectionTitle'

function Showcase({
  id,
  title,
  list,
  cta = false,
  carousel = false,
}: {
  id: string
  title: string
  list: EventItem[]
  cta?: boolean
  carousel?: boolean
}) {
  const { t, path } = useI18n()
  if (list.length === 0) return null

  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id={id}>{title}</SectionTitle>
      {carousel ? (
        <Carousel label={title}>
          {list.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </Carousel>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {list.map((event) => (
            <li key={event.slug} className="h-full">
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      )}
      {cta && (
        <Link
          to={path('/events')}
          className="group mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand shadow-sm transition-all duration-200 hover:border-brand"
        >
          {t.events.allEvents}
          <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </section>
  )
}

const highlights = sortedEvents.filter((ev) => ev.category === 'flagship' && ev.image).slice(0, 3)
const highlightSlugs = new Set(highlights.map((ev) => ev.slug))
const latest = sortedEvents.filter((ev) => ev.image && !ev.imageIsScreenshot && !highlightSlugs.has(ev.slug)).slice(0, 6)

export function Highlights() {
  const { t } = useI18n()
  return <Showcase id="highlights-heading" title={t.events.highlights} list={highlights} carousel />
}

export function LatestEvents() {
  const { t } = useI18n()
  return <Showcase id="latest-heading" title={t.events.latest} list={latest} cta />
}
