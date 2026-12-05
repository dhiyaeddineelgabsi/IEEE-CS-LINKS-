import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import Seo from '../components/Seo'
import { DraftBadge, LevelBadge, PendingBadge, achievementDate } from '../components/AchievementCard'
import { achievements, type Achievement } from '../data/achievements'
import { useI18n } from '../i18n'

/** Scroll distance (in viewport heights) spent on each card. */
const STEP = 0.7

/**
 * Awards & honours as one scroll-driven scene. The section is tall and its
 * content sticks to the screen: scrolling deals a deck of certificates (centre)
 * while a timeline (left, under the title) advances from award to award and
 * the story card (right) tells the current one: photo, level, description,
 * links. Clicking a date on the timeline jumps to its certificate.
 */
export default function Achievements() {
  const { t, lang, path } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const n = achievements.length

  useEffect(() => {
    const section = sectionRef.current
    if (!section || n < 2) return
    let frame = 0
    const update = () => {
      frame = 0
      const box = section.getBoundingClientRect()
      const travel = box.height - window.innerHeight
      const p = travel > 0 ? Math.min(1, Math.max(0, -box.top / travel)) : 0
      setActive(Math.min(n - 1, Math.floor(p * n)))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [n])

  /** Scroll so that card `i` is the front one. */
  const show = (i: number) => {
    const section = sectionRef.current
    if (!section) return
    const top = section.getBoundingClientRect().top + window.scrollY
    const travel = section.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / n) * travel, behavior: 'smooth' })
  }

  const current = achievements[active]

  return (
    <div className="flex flex-col">
      <Seo title={t.achievements.title} description={t.meta.pages.achievements} path="/achievements" />

      {n === 0 || !current ? (
        <p className="py-24 text-center text-sm text-muted">{t.achievements.empty}</p>
      ) : (
        <section
          ref={sectionRef}
          aria-labelledby="awards-heading"
          className="relative"
          style={{ height: `calc(${n * STEP * 100}vh + 100vh)` }}
        >
          <div className="sticky top-0 flex h-screen items-center pb-6 pt-20 lg:py-20">
            <div className="grid w-full items-center gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-12">
              {/* title + timeline */}
              <div className="flex flex-col items-center gap-8 lg:items-start">
                <header className="text-center lg:text-left">
                  <p className="relative inline-block whitespace-nowrap font-script text-2xl text-fg sm:text-3xl xl:text-4xl">
                    {t.achievements.kicker}
                    <svg aria-hidden="true" viewBox="0 0 120 10" preserveAspectRatio="none" className="absolute -bottom-1.5 left-1 h-2 w-24 text-[#d6333a]">
                      <path d="M2 7 C 30 2, 70 1, 118 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </p>
                  <h1 id="awards-heading" className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-4xl lg:mt-4 lg:text-5xl xl:text-6xl">
                    {t.achievements.headline[0]} <br className="hidden lg:block" />
                    {t.achievements.headline[1]}
                  </h1>
                </header>

                {/* the timeline: one waypoint per certificate, the line fills as the deck is dealt */}
                <ol className="relative hidden flex-col gap-4 pl-7 lg:flex" aria-label={t.achievements.title}>
                  <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-2 w-px bg-gradient-to-b from-cs-orange to-brand transition-[height] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                    style={{ height: n > 1 ? `calc((100% - 1rem) * ${active / (n - 1)})` : 0 }}
                  />
                  {achievements.map((a, i) => (
                    <li key={a.id} className="relative">
                      <button
                        type="button"
                        onClick={() => show(i)}
                        aria-current={i === active}
                        className="group flex flex-col items-start text-left"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-7 top-1 h-[11px] w-[11px] rounded-full ring-4 ring-page transition-transform duration-300 ${i === active ? 'beacon scale-125' : ''}`}
                          style={{ background: i <= active ? (a.color ?? '#faa41a') : 'var(--line)' }}
                        />
                        <span className="font-mono text-[11px] uppercase tracking-widest text-subtle">{achievementDate(a.date, lang)}</span>
                        <span className={`text-sm font-semibold transition-colors ${i === active ? 'text-fg' : 'text-muted group-hover:text-fg'}`}>
                          {(a.award ?? a.title)[lang]} · {(a.subject ?? a.title)[lang]}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              {/* the deck */}
              <ol className="relative mx-auto mt-6 h-[min(24rem,40vh)] w-[min(17rem,64vw)] lg:mt-0 lg:h-[min(26rem,60vh)] lg:w-[min(19rem,26vw)]" aria-hidden="true">
                {achievements.map((a, i) => (
                  <Certificate key={a.id} a={a} offset={i - active} />
                ))}
              </ol>

              {/* the story of the current award */}
              <article key={current.id} aria-live="polite" className="page-in mx-auto w-full max-w-sm overflow-hidden frame lg:mx-0">
                {current.image && (
                  <img src={current.image} alt="" width={1000} height={500} className="hidden aspect-[2/1] w-full object-cover sm:block" />
                )}
                <div className="flex flex-col gap-2 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* on phones the timeline is folded into this line */}
                    <span className="font-mono text-[11px] uppercase tracking-widest text-subtle lg:hidden">
                      {active + 1}/{n} · {achievementDate(current.date, lang)}
                    </span>
                    <LevelBadge level={current.level} />
                    {current.pending && <PendingBadge />}
                    {current.draft && <DraftBadge />}
                  </div>
                  <h2 className="font-display text-base font-bold leading-snug text-fg sm:text-lg">{current.title[lang]}</h2>
                  {current.recipient && <p className="text-xs font-semibold text-brand">{current.recipient[lang]}</p>}
                  <p className="line-clamp-3 text-sm leading-relaxed text-muted sm:line-clamp-none">{current.description[lang]}</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {current.url && (
                      <a
                        href={current.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-xs font-semibold text-page transition hover:opacity-85"
                      >
                        {t.achievements.visit}
                        <FaExternalLinkAlt aria-hidden="true" className="h-2.5 w-2.5" />
                      </a>
                    )}
                    {current.project && (
                      <Link
                        to={path('/projects')}
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-fg transition hover:border-fg/40"
                      >
                        {t.achievements.seeProject}
                        <FaArrowRight aria-hidden="true" className="h-2.5 w-2.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

/**
 * One certificate. `offset` is its place relative to the front card: 0 in
 * front, 1, 2… waiting behind (peeking above it), negative once dealt away.
 */
function Certificate({ a, offset }: { a: Achievement; offset: number }) {
  const { t, lang } = useI18n()
  const behind = Math.min(offset, 6)
  const style =
    offset < 0
      ? { transform: 'translateY(-130%) rotate(-10deg)', opacity: 0, zIndex: 60 }
      : {
          transform: `translateY(${-behind * 0.95}rem) scale(${1 - behind * 0.045})`,
          opacity: offset > 6 ? 0 : 1,
          zIndex: 50 - offset,
          filter: offset > 0 ? `brightness(${1 - behind * 0.1})` : undefined,
        }

  return (
    <li
      aria-hidden={offset !== 0}
      className="absolute inset-0 flex origin-top flex-col overflow-hidden rounded-[1.75rem] p-6 text-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none sm:p-7"
      style={{ background: a.color ?? '#1e3a66', ...style }}
    >
      <img src="/cs-logo-white.png" alt="" width={694} height={261} className="h-7 w-auto self-start" />

      <p className="mt-6 font-display text-2xl font-bold leading-tight text-white/45 sm:text-[1.7rem]">
        {(a.award ?? a.title)[lang]}.
        <br />
        {achievementDate(a.date, lang)}
      </p>
      <p className="mt-1 font-display text-2xl font-extrabold leading-tight sm:text-[1.7rem]">{(a.subject ?? a.title)[lang]}.</p>
      {a.recipient && (
        <p className="mt-3 text-xs font-semibold leading-snug text-white/85">
          {t.achievements.by}
          <br />
          {a.recipient[lang]}
        </p>
      )}
      {a.pending && (
        <span className="mt-3 self-start [&>span]:border-white/40 [&>span]:text-white/80">
          <PendingBadge />
        </span>
      )}

      <div className="mt-auto flex items-end justify-between gap-4">
        <div className="max-w-[11rem]">
          <p className="text-[9px] font-semibold text-white/80">{a.issuer} · {t.achievements.levels[a.level]}</p>
          <p className="mt-1 text-[8px] leading-snug text-white/60">{t.achievements.certificate}</p>
          <p className="mt-3 text-[10px] font-semibold text-white/80">
            ieee cs enit<span className="text-white/50">. {t.nav.achievements.toLowerCase()}</span>
          </p>
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-widest text-white/60 [writing-mode:vertical-rl]">
          {t.achievements.levels[a.level]}
        </span>
      </div>
    </li>
  )
}
