import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { achievements } from '../data/achievements'
import { useI18n } from '../i18n'
import AchievementCard from './AchievementCard'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

/** Latest three achievements; hidden while the list is empty. */
export default function AchievementsPreview() {
  const { t, path } = useI18n()
  if (achievements.length === 0) return null

  return (
    <section aria-labelledby="achievements-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="achievements-heading">{t.achievements.title}</SectionTitle>
      <p className="mx-auto max-w-xl text-center text-sm text-muted">{t.achievements.intro}</p>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {achievements.slice(0, 3).map((a, i) => (
          <Reveal as="li" key={a.id} delay={i * 120} className="h-full">
            <AchievementCard achievement={a} />
          </Reveal>
        ))}
      </ul>
      <Link
        to={path('/achievements')}
        className="group mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand shadow-sm transition-all duration-200 hover:border-brand"
      >
        {t.achievements.cta}
        <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </section>
  )
}
