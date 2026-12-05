import { Link } from 'react-router-dom'
import { FaExternalLinkAlt, FaTrophy } from 'react-icons/fa'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import { DraftBadge, LevelBadge, PendingBadge, achievementDate } from './AchievementCard'
import { achievements } from '../data/achievements'
import { findEvent, hasDetail } from '../data/events'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'

/**
 * The full story behind each certificate of the deck: awards as waypoints
 * along a trajectory that draws itself into view, each tinted with the colour
 * of its certificate.
 */
export default function AchievementTimeline() {
  const { t, lang, path } = useI18n()
  const { ref, seen } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="story-heading" className="flex flex-col gap-10">
      <SectionTitle id="story-heading" intro={t.achievements.intro}>
        {t.achievements.story}
      </SectionTitle>

      <div ref={ref} className="relative">
        <span
          aria-hidden="true"
          className={`trajectory ${seen ? 'trajectory-in' : ''} absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-cs-orange via-brand to-transparent md:left-1/2`}
        />
        <ol className="flex flex-col gap-10">
          {achievements.map((a, i) => {
            const event = a.eventSlug ? findEvent(a.eventSlug) : undefined
            const right = i % 2 === 1
            const color = a.color ?? '#faa41a'
            return (
              <Reveal as="li" key={a.id} id={a.id} className="relative scroll-mt-28 pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0">
                <span
                  aria-hidden="true"
                  className="beacon absolute left-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full ring-4 ring-page md:left-1/2"
                  style={{ background: color }}
                />
                <div className={right ? 'md:col-start-2' : 'md:text-right'}>
                  <p className="font-mono text-xs uppercase tracking-widest text-subtle">{achievementDate(a.date, lang)}</p>
                  <article className="mt-2 overflow-hidden frame frame-hover text-left">
                    {a.image ? (
                      <img src={a.image} alt="" loading="lazy" width={1000} height={500} className="aspect-[2/1] w-full object-cover" />
                    ) : (
                      <div aria-hidden="true" className="flex aspect-[3/1] items-center justify-center" style={{ background: `linear-gradient(135deg, #04070e, ${color})` }}>
                        <FaTrophy className="h-8 w-8 text-white/85" />
                      </div>
                    )}
                    <div className="flex flex-col gap-2 p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <LevelBadge level={a.level} />
                        {a.pending && <PendingBadge />}
                        {a.draft && <DraftBadge />}
                      </div>
                      <h3 className="font-display text-lg font-bold leading-snug text-fg">{a.title[lang]}</h3>
                      {a.recipient && <p className="text-xs font-semibold text-brand">{a.recipient[lang]}</p>}
                      <p className="text-sm leading-relaxed text-muted">{a.description[lang]}</p>
                      <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
                        {event && hasDetail(event) && (
                          <Link to={path(`/events/${event.slug}`)} className="text-brand hover:underline">
                            {t.achievements.event} · {event.title}
                          </Link>
                        )}
                        {a.project && (
                          <Link to={path('/projects')} className="text-brand hover:underline">
                            {t.achievements.seeProject}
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
    </section>
  )
}
