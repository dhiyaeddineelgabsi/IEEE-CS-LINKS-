import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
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
      <SectionTitle id="workshops-heading">{t.home.workshops}</SectionTitle>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {latest.map((workshop) => (
          <li key={workshop.id} className="h-full">
            <WorkshopCard workshop={workshop} />
          </li>
        ))}
      </ul>

      <Link
        to={path('/workshops')}
        className="group mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand shadow-sm transition-all duration-200 hover:border-brand"
      >
        {t.home.allWorkshops}
        <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </section>
  )
}
