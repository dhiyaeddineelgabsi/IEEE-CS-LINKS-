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
      <SectionTitle id="achievements-heading" intro={t.achievements.intro} action={{ to: path('/achievements'), label: t.achievements.cta }}>
        {t.achievements.title}
      </SectionTitle>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {achievements.slice(0, 3).map((a, i) => (
          <Reveal as="li" key={a.id} delay={i * 120} className="h-full">
            <AchievementCard achievement={a} />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
