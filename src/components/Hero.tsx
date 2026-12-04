import { useEffect, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { stats } from '../data/site'
import { useI18n } from '../i18n'
import CountUp from './CountUp'

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const subscribeMotion = (cb: () => void) => {
  const mq = matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function RotatingWord({ words }: { words: readonly string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduceMotion()) return
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400)
    return () => clearInterval(id)
  }, [words.length])
  return (
    <span key={i} className="tag-swap inline-block font-bold text-cs-orange">
      {words[i % words.length]}
    </span>
  )
}

export default function Hero() {
  const { t, lang, path } = useI18n()
  const video = !useSyncExternalStore(subscribeMotion, reduceMotion, () => false)
  const showStats = stats.length >= 2

  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#002a45] via-[#00497a] to-brand-solid px-6 py-12 text-center text-white shadow-[0_20px_50px_rgba(0,73,122,0.35)] sm:px-10 sm:py-16"
    >
      {/* Mobile: full 16:9 frame at the top of the card. sm+: immersive background. */}
      <div
        aria-hidden="true"
        className="relative -mx-6 -mt-12 mb-8 aspect-video overflow-hidden sm:absolute sm:inset-0 sm:m-0 sm:aspect-auto"
      >
        {video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero/techx-loop-poster.webp"
            tabIndex={-1}
            className="h-full w-full object-cover"
          >
            <source src="/hero/techx-loop.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/hero/techx-loop-poster.webp"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#00497a] to-transparent sm:hidden" />
        <div className="absolute inset-0 hidden bg-[#002a45]/40 sm:block" />
        <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_at_center,rgba(0,34,56,0.55)_0%,rgba(0,34,56,0.15)_70%)] sm:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-b from-[#002a45]/50 via-transparent to-[#002a45]/60 sm:block" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 [background-image:radial-gradient(circle,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cs-orange/25 blur-3xl"
      />

      <div className="relative flex flex-col items-center [text-shadow:0_2px_14px_rgba(0,20,40,0.55)]">
        <img
          src="/cs-logo-white.png"
          alt=""
          width={820}
          height={307}
          className="hero-rise h-auto w-52 sm:w-64"
        />

        <span style={{ '--d': '120ms' } as CSSProperties} className="hero-rise mt-8 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/90">
          <IoLocationSharp aria-hidden="true" className="h-3.5 w-3.5 text-cs-orange" />
          {t.hero.eyebrow}
        </span>

        <h1
          id="page-title"
          style={{ '--d': '240ms' } as CSSProperties}
          className="hero-rise mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl"
        >
          {t.chapter.name}{' '}
          <span className="block text-cs-orange">{t.chapter.chapter}</span>
        </h1>

        <p
          style={{ '--d': '360ms' } as CSSProperties}
          className="hero-rise mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
        >
          {t.hero.tagline}
        </p>
        <p
          aria-hidden="true"
          style={{ '--d': '460ms' } as CSSProperties}
          className="hero-rise mt-3 h-7 font-display text-lg text-white/90"
        >
          <RotatingWord words={t.hero.words} />
        </p>

        <div
          style={{ '--d': '560ms' } as CSSProperties}
          className="hero-rise mt-6 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            to={path('/workshops')}
            className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-6 py-3 font-display text-sm font-bold text-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffb83d]"
          >
            {t.hero.ctaPrimary}
            <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`/${lang}#join`}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 font-display text-sm font-bold text-white transition-colors duration-200 hover:bg-white/10"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        <nav
          aria-label={t.hero.quick}
          style={{ '--d': '640ms' } as CSSProperties}
          className="hero-rise mt-6 flex flex-wrap justify-center gap-2"
        >
          {[
            { to: path('/events'), label: t.nav.events },
            { to: path('/projects'), label: t.nav.projects },
            { to: path('/about#history'), label: t.station.history },
            { to: path('/achievements'), label: t.station.achievements },
            { to: path('/team'), label: t.nav.team },
          ].map((tab) => (
            <Link
              key={tab.to}
              to={tab.to}
              className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-cs-orange hover:bg-cs-orange/15 hover:text-white"
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        {showStats && (
          <dl
            style={{ '--d': '700ms' } as CSSProperties}
            className="hero-rise mt-12 grid w-full max-w-2xl grid-cols-2 gap-6 border-t border-white/20 pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label.en} className="flex flex-col items-center gap-1">
                <dd className="order-1 font-display text-3xl font-extrabold tabular-nums sm:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="order-2 text-xs font-medium uppercase tracking-wider text-white/75">
                  {stat.label[lang]}
                </dt>
              </div>
            ))}
          </dl>
        )}
      </div>
      <a
        href={`/${lang}#highlights`}
        aria-label={t.hero.scroll}
        className="scroll-cue absolute bottom-3 left-1/2 hidden h-8 w-5 -translate-x-1/2 justify-center rounded-full border border-white/50 pt-1.5 sm:flex"
      >
        <span className="h-1.5 w-0.5 rounded bg-white/80" />
      </a>
    </section>
  )
}
