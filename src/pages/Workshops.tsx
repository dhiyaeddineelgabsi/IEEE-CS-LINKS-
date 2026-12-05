import Seo from '../components/Seo'
import SectionTitle from '../components/SectionTitle'
import WorkshopCard from '../components/WorkshopCard'
import WorkshopCube, { type WorkshopGroup } from '../components/WorkshopCube'
import { seriesTitles, sortedEvents } from '../data/events'
import { mandateStart } from '../data/site'
import { mandate } from '../data/team'
import { workshops } from '../data/workshops'
import { useI18n } from '../i18n'

/** This mandate's workshops and bootcamps, newest first; sessions of a series share one box. */
const mandateWorkshops: WorkshopGroup[] = (() => {
  const groups = new Map<string, WorkshopGroup>()
  for (const ev of sortedEvents) {
    const isWorkshop =
      ev.category === 'workshop' || ev.category === 'bootcamp' || (ev.category === 'outreach' && /workshop/i.test(ev.title))
    if (ev.date < mandateStart || !isWorkshop) continue
    const key = ev.series ?? ev.slug
    const group = groups.get(key) ?? { key, title: ev.series ? seriesTitles[ev.series] : ev.title, sessions: [] }
    group.sessions.unshift(ev)
    groups.set(key, group)
  }
  return [...groups.values()]
})()

export default function Workshops() {
  const { t } = useI18n()

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <Seo title={t.workshops.title} description={t.meta.pages.workshops} path="/workshops" />

      <h1 className="pt-6 text-center font-display text-5xl font-extrabold tracking-tight text-fg sm:pt-10 sm:text-7xl">
        {t.workshops.title}
      </h1>

      {/* This mandate: one exhibition box per workshop or series */}
      <section aria-labelledby="mandate-workshops" className="flex flex-col gap-6">
        <SectionTitle id="mandate-workshops" intro={t.workshops.mandateIntro}>
          {t.workshops.mandate.replace('{year}', String(mandate))}
        </SectionTitle>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          {mandateWorkshops.map((group) => (
            <li key={group.key}>
              <WorkshopCube group={group} />
            </li>
          ))}
        </ul>
      </section>

      {/* Slides and recordings */}
      <section aria-labelledby="workshop-resources" className="flex flex-col gap-6">
        <SectionTitle id="workshop-resources" intro={t.workshops.resourcesIntro}>
          {t.workshops.resourcesTitle}
        </SectionTitle>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {workshops.map((workshop) => (
            <li key={workshop.id} className="h-full">
              <WorkshopCard workshop={workshop} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
