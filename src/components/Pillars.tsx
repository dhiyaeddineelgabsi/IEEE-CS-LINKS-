import { FaChalkboardTeacher, FaCode, FaUsers } from 'react-icons/fa'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

const looks = [
  { photo: '/events/im4.webp', from: 'from-[#002a45]', to: 'to-brand-solid' },
  { photo: '/events/imxt2.webp', from: 'from-[#1b2d4a]', to: 'to-[#00497a]' },
  { photo: '/events/im11.webp', from: 'from-[#3a2306]', to: 'to-[#9a5b06]' },
]

/**
 * "What we do" as stacking cards: each card sticks a little lower than the
 * previous one, so they pile up like a deck while you scroll.
 */
export default function Pillars() {
  const { t } = useI18n()
  const items = [
    { Icon: FaChalkboardTeacher, ...t.pillars.learn },
    { Icon: FaCode, ...t.pillars.practice },
    { Icon: FaUsers, ...t.pillars.connect },
  ]

  return (
    <section aria-labelledby="pillars-heading" className="flex flex-col gap-6">
      <SectionTitle id="pillars-heading">{t.home.pillars}</SectionTitle>

      <ol className="flex flex-col gap-6 pb-4">
        {items.map(({ Icon, title, text }, i) => (
          <li
            key={title}
            className="sticky"
            style={{ top: `calc(5.5rem + ${i * 1.75}rem)` }}
          >
            <article
              className={`group grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${looks[i].from} ${looks[i].to} text-white shadow-[0_-10px_40px_rgba(0,20,40,0.25)] md:min-h-72 md:grid-cols-[1.1fr_1fr]`}
            >
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-9">
                <span className="flex items-center justify-between">
                  <span className="font-mono text-sm tracking-[0.3em] text-white/60">0{i + 1} / 03</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cs-orange transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                </span>
                <span>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{text}</p>
                </span>
              </div>
              <div className="relative hidden overflow-hidden md:block">
                <img
                  src={looks[i].photo}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden="true" className={`absolute inset-0 bg-gradient-to-r ${looks[i].from} via-transparent to-transparent opacity-80`} />
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
