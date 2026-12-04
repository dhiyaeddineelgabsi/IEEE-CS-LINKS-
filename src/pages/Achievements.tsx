import { Link } from 'react-router-dom'
import { FaExternalLinkAlt, FaTrophy } from 'react-icons/fa'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import { DraftBadge, LevelBadge, achievementDate } from '../components/AchievementCard'
import { achievements } from '../data/achievements'
import { findEvent, hasDetail } from '../data/events'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'

/** Awards as waypoints along a trajectory that draws itself when it scrolls into view. */
export default function Achievements() {
  const { t, lang, path } = useI18n()
  const { ref, seen } = useInView<HTMLDivElement>()

  return (
    <div className="flex flex-col gap-10">
      <Seo title={t.achievements.title} description={t.meta.pages.achievements} path="/achievements" />
      <header className="flex flex-col items-center text-center">
        <p className="eyebrow">{t.achievements.eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-fg sm:text-4xl">{t.achievements.title}</h1>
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
              return (
                <Reveal as="li" key={a.id} className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0">
                  <span
                    aria-hidden="true"
                    className="beacon absolute left-4 top-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-cs-orange ring-4 ring-page md:left-1/2"
                  />
                  <div className={right ? 'md:col-start-2' : 'md:text-right'}>
                    <p className="font-mono text-xs uppercase tracking-widest text-subtle">
                      {achievementDate(a.date, lang)}
                    </p>
                    <article className="mt-2 overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-sm transition-all duration-300 hover:border-cs-orange/60 hover:shadow-xl">
                      {a.image ? (
                        <img src={a.image} alt="" loading="lazy" width={800} height={400} className="aspect-[2/1] w-full object-cover" />
                      ) : (
                        <div aria-hidden="true" className="flex aspect-[3/1] items-center justify-center bg-gradient-to-br from-[#04070e] via-[#0b1d33] to-[#00497a]">
                          <FaTrophy className="h-8 w-8 text-cs-orange" />
                        </div>
                      )}
                      <div className="flex flex-col gap-2 p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <LevelBadge level={a.level} />
                          {a.draft && <DraftBadge />}
                        </div>
                        <h2 className="font-display text-lg font-bold leading-snug text-fg">{a.title[lang]}</h2>
                        {a.recipient && <p className="text-xs font-semibold text-brand">{a.recipient[lang]}</p>}
                        <p className="text-sm leading-relaxed text-muted">{a.description[lang]}</p>
                        <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
                          {event && hasDetail(event) && (
                            <Link to={path(`/events/${event.slug}`)} className="text-brand hover:underline">
                              {t.achievements.event} · {event.title}
                            </Link>
                          )}
                          {a.url && (
                            <a href={a.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">
                              {t.achievements.proof}
                              <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </div>
                </Reveal>
              )
            })}
          </ol>
        </div>
      )}
    </div>
  )
}
