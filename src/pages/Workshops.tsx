import Seo from '../components/Seo'
import SectionTitle from '../components/SectionTitle'
import WorkshopCard from '../components/WorkshopCard'
import { workshops } from '../data/workshops'
import { useI18n } from '../i18n'

export default function Workshops() {
  const { t } = useI18n()

  return (
    <section aria-labelledby="workshops-heading" className="flex flex-col gap-4 lg:gap-5">
      <Seo title={t.workshops.title} description={t.meta.pages.workshops} path="/workshops" />
      <SectionTitle id="workshops-heading" as="h1">{t.workshops.title}</SectionTitle>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {workshops.map((workshop) => (
          <li key={workshop.id} className="h-full">
            <WorkshopCard workshop={workshop} />
          </li>
        ))}
      </ul>
    </section>
  )
}
