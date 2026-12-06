import { workshops } from '../data/workshops'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'
import WorkshopCard from './WorkshopCard'

const PREVIEW_COUNT = 3

export default function WorkshopsPreview() {
  const { t, path } = useI18n()
  // Most recent workshops are last in the data file.
  const latest = workshops.slice(-PREVIEW_COUNT).reverse()

  return (
    <section aria-labelledby="workshops-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="workshops-heading" action={{ to: path('/workshops'), label: t.home.allWorkshops }}>
        {t.home.workshops}
      </SectionTitle>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {latest.map((workshop) => (
          <li key={workshop.id} className="h-full">
            <WorkshopCard workshop={workshop} />
          </li>
        ))}
      </ul>

    </section>
  )
}
