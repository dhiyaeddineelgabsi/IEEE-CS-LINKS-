import { Link } from 'react-router-dom'
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PhotoSlider from '../components/PhotoSlider'
import { DraftBadge, LevelBadge, PendingBadge, achievementDate } from '../components/AchievementCard'
import { achievements } from '../data/achievements'
import { findEvent, hasDetail } from '../data/events'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'

const DEFAULT_COLOR = '#1e3a66'

/**
 * Awards as waypoints along a trajectory that draws itself when it scrolls into
 * view. Each award has its own colour, like a certificate: it frames the card,
 * lights its waypoint and fills the header of the awards that have no photo.
 */
export default function Achievements() {
  const { t, lang, path } = useI18n()
  const { ref, seen } = useInView<HTMLDivElement>()

  return (
    <div className="flex flex-col gap-10">
      <Seo title={t.achievements.title} description={t.meta.pages.achievements} path="/achievements" />
      <header className="flex flex-col items-center text-center">
        <p className="relative inline-block whitespace-nowrap font-script text-2xl text-fg sm:text-3xl">
          {t.achievements.kicker}
          <svg aria-hidden="true" viewBox="0 0 120 10" preserveAspectRatio="none" className="absolute -bottom-1.5 left-1 h-2 w-24 text-cs-orange">
            <path d="M2 7 C 30 2, 70 1, 118 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
          {t.achievements.headline[0]} {t.achievements.headline[1]}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t.achievements.intro}</p>
      </header>

      {achievements.length === 0 ? (
        <p className="text-center text-sm text-muted">{t.achievements.empty}</p>
      ) : (
        <div ref={ref} className="relative">
          <span
            aria-hidden="true"
            className={`trajectory ${seen ? 'trajectory-in' : ''} absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-cs-orange via-brand to-transparent md:left-1/2`}
          />
          <ol className="flex flex-col gap-10">
            {achievements.map((a, i) => {
              const event = a.eventSlug ? findEvent(a.eventSlug) : undefined
              const right = i % 2 === 1
              const color = a.color ?? DEFAULT_COLOR
              return (
                <Reveal as="li" key={a.id} className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0">
                  <span
                    aria-hidden="true"
                    className="beacon absolute left-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full ring-4 ring-page md:left-1/2"
                    style={{ background: color }}
                  />
                  <div className={right ? 'md:col-start-2' : 'md:text-right'}>
                    <p className="font-mono text-xs uppercase tracking-widest text-subtle">
                      {achievementDate(a.date, lang)}
                    </p>
                    {/* the coloured frame, like the border of a certificate */}
                    <div
                      className="mt-2 rounded-[1.4rem] p-1.5 text-left shadow-[0_24px_50px_-28px_var(--glow)] transition-transform duration-300 hover:-translate-y-1"
                      style={{ background: `linear-gradient(145deg, ${color}, color-mix(in srgb, ${color} 55%, #05070c))`, ['--glow' as string]: color }}
                    >
                      <article className="overflow-hidden rounded-2xl bg-surface">
                        {a.gallery && a.gallery.length > 0 ? (
                          <PhotoSlider photos={a.gallery} />
                        ) : a.image ? (
                          <img src={a.image} alt="" loading="lazy" width={800} height={400} className="aspect-[2/1] w-full object-cover" />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="flex aspect-[3/1] flex-col justify-between p-5 text-white"
                            style={{ background: `linear-gradient(145deg, color-mix(in srgb, ${color} 80%, #fff), ${color} 60%)` }}
                          >
                            <img src="/cs-logo-white.png" alt="" width={694} height={261} className="h-6 w-auto self-start" />
                            <p className="font-display text-xl font-extrabold leading-tight">
                              <span className="text-white/55">{(a.award ?? a.title)[lang]}. </span>
                              {(a.subject ?? a.title)[lang]}.
                            </p>
                          </div>
                        )}
                        <div className="flex flex-col gap-2 p-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <LevelBadge level={a.level} />
                            {a.pending && <PendingBadge />}
                            {a.draft && <DraftBadge />}
                          </div>
                          <h2 className="font-display text-lg font-bold leading-snug text-fg">{a.title[lang]}</h2>
                          {a.recipient && <p className="text-xs font-semibold text-brand">{a.recipient[lang]}</p>}
                          {a.description && <p className="text-sm leading-relaxed text-muted">{a.description[lang]}</p>}
                          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
                            {event && hasDetail(event) && (
                              <Link to={path(`/events/${event.slug}`)} className="text-brand hover:underline">
                                {t.achievements.event} · {event.title}
                              </Link>
                            )}
                            {a.url && (
                              <a href={a.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1.5 text-brand hover:underline">
                                {t.achievements.proof}
                                <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
                              </a>
                            )}
                            {a.project && (
                              <Link to={path('/projects')} className="inline-flex items-center gap-1.5 py-1.5 text-brand hover:underline">
                                {t.achievements.seeProject}
                                <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ol>
          <p className="relative mx-auto mt-12 w-fit rounded-full border border-dashed border-line bg-page px-4 py-2 text-center text-sm italic text-muted">
            {t.achievements.more}
          </p>
        </div>
      )}
    </div>
  )
}
