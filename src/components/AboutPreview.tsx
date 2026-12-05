import { Link } from 'react-router-dom'
import { FaArrowRight, FaCompass, FaHandsHelping, FaLightbulb } from 'react-icons/fa'
import { events } from '../data/events'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'
import PhotoDeck from './PhotoDeck'

/** Year of the chapter's first recorded event. */
const since = events.reduce((min, ev) => (ev.date < min ? ev.date : min), events[0].date).slice(0, 4)

/**
 * Home "About IEEE ENIT CS SBC": a self-shuffling pile of chapter photos with a
 * "since" badge circled by the slogan, beside who we are, our mission, our three values and links
 * to the About page and the board.
 */
export default function AboutPreview() {
  const { t, path } = useI18n()
  const photos = [
    { src: '/about/techx-group.webp', width: 1600, height: 1067, focus: 'center 70%', ...t.home.photos.group },
    { src: '/about/team.webp', width: 1600, height: 1067, focus: 'center 62%', ...t.home.photos.team },
    { src: '/events/imtx.webp', width: 1200, height: 675, ...t.home.photos.crowd },
  ]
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
        <PhotoDeck photos={photos}>
          <span className="absolute bottom-[2%] left-0 z-[60] flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
            {/* The slogan circles the badge */}
            <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id="since-ring" d="M60,60 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
              </defs>
              <circle cx="60" cy="60" r="59" className="fill-surface" />
              <text className="fill-fg font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
                <textPath href="#since-ring" textLength="312">
                  Together We Shine · IEEE CS ENIT ·
                </textPath>
              </text>
            </svg>
            <span className="relative flex h-[62%] w-[62%] flex-col items-center justify-center rounded-full bg-cs-orange text-slate-900 shadow-lg">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em]">{t.home.since}</span>
              <span className="font-display text-xl font-extrabold leading-none sm:text-2xl">{since}</span>
            </span>
          </span>
        </PhotoDeck>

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
