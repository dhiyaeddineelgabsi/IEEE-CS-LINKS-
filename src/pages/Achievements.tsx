import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import Seo from '../components/Seo'
import AchievementTimeline from '../components/AchievementTimeline'
import { PendingBadge, achievementDate } from '../components/AchievementCard'
import { achievements, type Achievement } from '../data/achievements'
import { useI18n } from '../i18n'

/** Scroll distance (in viewport heights) spent on each card. */
const STEP = 0.7

/**
 * Awards & honours as a deck of certificates. The section is tall and its
 * content sticks to the screen: scrolling through it deals the deck, the front
 * certificate flies off and the next one comes forward, while the side panel
 * names the award. The dots jump straight to a card, and the timeline below
 * tells the story behind each one.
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
    <div className="flex flex-col gap-16 lg:gap-20">
      <Seo title={t.achievements.title} description={t.meta.pages.achievements} path="/achievements" />

      {n === 0 ? (
        <p className="py-24 text-center text-sm text-muted">{t.achievements.empty}</p>
      ) : (
        // On wide screens the title holds the left column; the deck and its caption stick to the screen.
        <div className="lg:grid lg:grid-cols-[1fr_2fr] lg:gap-14">
          {/* title */}
          <header className="pt-6 text-center lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:items-start lg:justify-center lg:self-start lg:pt-0 lg:text-left">
            <p className="relative inline-block whitespace-nowrap font-script text-3xl text-fg sm:text-4xl lg:text-3xl xl:text-4xl">
              {t.achievements.kicker}
              <svg aria-hidden="true" viewBox="0 0 120 10" preserveAspectRatio="none" className="absolute -bottom-1.5 left-1 h-2 w-24 text-[#d6333a]">
                <path d="M2 7 C 30 2, 70 1, 118 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </p>
            <h1 id="awards-heading" className="mt-4 whitespace-nowrap font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-5xl xl:text-6xl">
              {t.achievements.headline[0]}
              <br />
              {t.achievements.headline[1]}
            </h1>
          </header>
          <section ref={sectionRef} aria-labelledby="awards-heading" className="relative" style={{ height: `calc(${n * STEP * 100}vh + 100vh)` }}>
            <div className="sticky top-0 flex h-screen items-center py-20">
              <div className="grid w-full items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
                {/* the deck */}
                <ol className="relative mx-auto h-[min(26rem,55vh)] w-[min(19rem,74vw)]" aria-label={t.achievements.title}>
                  {achievements.map((a, i) => (
                    <Certificate key={a.id} a={a} offset={i - active} />
                  ))}
                </ol>

                {/* rail + caption */}
                <div className="flex items-center justify-center gap-6 lg:justify-start">
                  <div className="flex flex-col gap-2.5" role="group" aria-label={t.achievements.title}>
                    {achievements.map((a, i) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => show(i)}
                        aria-label={t.achievements.show.replace('{n}', String(i + 1))}
                        aria-current={i === active}
                        className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${i === active ? 'scale-125 bg-fg' : 'bg-fg/25 hover:bg-fg/50'}`}
                      />
                    ))}
                  </div>
                  {current && (
                    <div key={current.id} aria-live="polite" className="page-in max-w-xs text-left">
                      <p className="text-base leading-snug text-muted sm:text-lg">
                        <span className="font-semibold text-fg">{current.issuer}</span> • {current.title[lang].replace(`, ${current.issuer}`, '')}
                      </p>
                      {current.recipient && <p className="mt-1 text-sm text-subtle">{current.recipient[lang]}</p>}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {current.url && (
                          <a
                            href={current.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-page transition hover:opacity-85"
                          >
                            {t.achievements.visit}
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {current.project && (
                          <Link
                            to={path('/projects')}
                            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg/40"
                          >
                            {t.achievements.seeProject}
                            <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                          </Link>
                        )}
                        <a
                          href={`#${current.id}`}
                          className="inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold text-muted transition hover:text-fg"
                        >
                          {t.achievements.details}
                          <span aria-hidden="true">↓</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {n > 0 && <AchievementTimeline />}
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
