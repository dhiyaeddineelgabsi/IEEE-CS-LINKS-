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
      <SectionTitle id={id} action={cta ? { to: path('/events'), label: t.events.allEvents } : undefined}>
        {title}
      </SectionTitle>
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
