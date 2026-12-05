import { Link } from 'react-router-dom'
import { FaArrowRight, FaCompass, FaHandsHelping, FaLightbulb } from 'react-icons/fa'
import { events } from '../data/events'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

/** Year of the chapter's first recorded event. */
const since = events.reduce((min, ev) => (ev.date < min ? ev.date : min), events[0].date).slice(0, 4)

/**
 * Home "About IEEE ENIT CS SBC": two overlapping chapter photos with a
 * "since" badge, beside who we are, our mission, our three values and links
 * to the About page and the board.
 */
export default function AboutPreview() {
  const { t, path } = useI18n()
  const values = [
    { Icon: FaLightbulb, ...t.about.values.curiosity },
    { Icon: FaHandsHelping, ...t.about.values.sharing },
    { Icon: FaCompass, ...t.about.values.impact },
  ]

  return (
    <section aria-labelledby="about-heading" className="flex scroll-mt-24 flex-col gap-6 lg:gap-8">
      <SectionTitle id="about-heading">{t.home.aboutTitle}</SectionTitle>

      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Photos */}
        <div className="relative mx-auto aspect-[6/5] w-full max-w-xl">
          <img
            src="/events/imtx.webp"
            alt={t.home.aboutPhotoAlt}
            width={1200}
            height={675}
            loading="lazy"
            className="absolute left-0 top-0 aspect-[4/3] w-[80%] rounded-3xl object-cover shadow-[0_18px_40px_rgba(0,40,70,0.25)]"
          />
          <img
            src="/events/im3.webp"
            alt=""
            width={1200}
            height={742}
            loading="lazy"
            className="absolute bottom-0 right-0 aspect-[4/3] w-[52%] rounded-3xl border-[6px] border-surface object-cover shadow-[0_18px_40px_rgba(0,40,70,0.3)]"
          />
          <span className="absolute bottom-[12%] left-[6%] flex h-24 w-24 flex-col items-center justify-center rounded-full bg-cs-orange text-slate-900 shadow-lg ring-[6px] ring-surface sm:h-28 sm:w-28">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{t.home.since}</span>
            <span className="font-display text-2xl font-extrabold leading-none sm:text-3xl">{since}</span>
          </span>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-xl font-extrabold text-fg sm:text-2xl">{t.about.whoTitle}</h3>
          <p className="text-sm leading-relaxed text-muted sm:text-base">{t.about.who}</p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">{t.about.mission}</p>

          <ul className="mt-1 flex flex-col gap-3">
            {values.map(({ Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cs-orange/15 text-warn">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-muted">
                  <strong className="font-display font-bold text-fg">{title}.</strong> {text}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              to={path('/about')}
              className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-5 py-2.5 font-display text-sm font-bold text-slate-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#ffb83d]"
            >
              {t.home.aboutCta}
              <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to={path('/team')}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand transition-colors hover:border-brand"
            >
              {t.about.ctaTeam}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
