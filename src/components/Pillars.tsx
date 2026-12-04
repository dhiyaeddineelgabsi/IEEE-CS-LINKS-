import { FaChalkboardTeacher, FaCode, FaUsers } from 'react-icons/fa'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

export default function Pillars() {
  const { t } = useI18n()
  const items = [
    { Icon: FaChalkboardTeacher, ...t.pillars.learn },
    { Icon: FaCode, ...t.pillars.practice },
    { Icon: FaUsers, ...t.pillars.connect },
  ]

  return (
    <section aria-labelledby="pillars-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="pillars-heading">{t.home.pillars}</SectionTitle>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {items.map(({ Icon, title, text }) => (
          <li
            key={title}
            className="rounded-2xl border border-line bg-surface p-6 shadow-sm"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-fg">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
