import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaCompass, FaHandsHelping, FaLightbulb } from 'react-icons/fa'
import Seo from '../components/Seo'
import SectionTitle from '../components/SectionTitle'
import Tesseract from '../components/Tesseract'
import EventRow from '../components/EventRow'
import Reveal from '../components/Reveal'
import CountUp from '../components/CountUp'
import { events } from '../data/events'
import { stats } from '../data/site'
import { useI18n } from '../i18n'

/** Chronological list of active years and the number of events in each. */
const years = [...new Set(events.map((ev) => ev.date.slice(0, 4)))].sort()
const counts: Record<string, number> = Object.fromEntries(
  years.map((y) => [y, events.filter((ev) => ev.date.startsWith(y)).length]),
)
const latestYear = years[years.length - 1]

export default function About() {
  const { t, lang, path } = useI18n()
  const [year, setYear] = useState(latestYear)
  const yearEvents = events
    .filter((ev) => ev.date.startsWith(year))
    .sort((a, b) => a.date.localeCompare(b.date))
  const values = [
    { Icon: FaLightbulb, ...t.about.values.curiosity },
    { Icon: FaHandsHelping, ...t.about.values.sharing },
    { Icon: FaCompass, ...t.about.values.impact },
  ]

  return (
    <div className="flex flex-col gap-12">
      <Seo title={t.about.title} description={t.meta.pages.about} path="/about" />

      <header className="flex flex-col items-center text-center">
        <p className="eyebrow">{t.about.eyebrow.replace('{year}', years[0])}</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-fg sm:text-4xl">{t.about.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{t.about.intro}</p>
      </header>

      <Reveal>
        <section aria-labelledby="who-heading" className="grid gap-5 md:grid-cols-5 md:items-start">
          <div className="md:col-span-3">
            <h2 id="who-heading" className="font-display text-xl font-extrabold text-fg sm:text-2xl">
              {t.about.whoTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{t.about.who}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{t.about.mission}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3 md:col-span-2">
            {stats.map((stat) => (
              <div key={stat.label.en} className="flex flex-col rounded-2xl border border-line bg-surface p-4 shadow-sm">
                <dd className="order-1 font-display text-2xl font-extrabold tabular-nums text-brand">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="order-2 mt-1 text-xs leading-snug text-subtle">{stat.label[lang]}</dt>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      <section aria-labelledby="values-heading" className="flex flex-col gap-4 lg:gap-5">
        <SectionTitle id="values-heading">{t.about.valuesTitle}</SectionTitle>
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {values.map(({ Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 120}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cs-orange/15 text-warn">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-fg">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="history-heading" className="flex scroll-mt-24 flex-col gap-4 lg:gap-5" id="history">
        <SectionTitle id="history-heading">{t.about.historyTitle}</SectionTitle>
        <p className="mx-auto max-w-xl text-center text-sm text-muted">{t.about.historyIntro}</p>
        <Reveal>
          <Tesseract years={years} counts={counts} selected={year} onSelect={setYear} labelledBy="history-heading" />
        </Reveal>

        <div aria-live="polite" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3 border-b border-line pb-2">
            <h3 className="font-display text-2xl font-extrabold text-fg">
              <span className="text-cs-orange">{year}</span>
            </h3>
            <p className="font-mono text-xs uppercase tracking-wider text-subtle">
              {counts[year]} {t.events.count}
            </p>
          </div>
          <ul key={year} className="page-in flex flex-col gap-2">
            {yearEvents.map((ev) => (
              <li key={ev.slug}>
                <EventRow event={ev} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to={path('/achievements')}
          className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-6 py-3 font-display text-sm font-bold text-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffb83d]"
        >
          {t.about.ctaAchievements}
          <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <Link
          to={path('/team')}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-display text-sm font-bold text-brand transition-colors hover:border-brand"
        >
          {t.about.ctaTeam}
        </Link>
      </div>
    </div>
  )
}
