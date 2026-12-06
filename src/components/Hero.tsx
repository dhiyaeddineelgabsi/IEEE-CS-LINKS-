import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { stats } from '../data/site'
import { useI18n } from '../i18n'
import Odometer from './Odometer'
import HeroIntro from './HeroIntro'

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const subscribeMotion = (cb: () => void) => {
  const mq = matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export default function Hero() {
  const { t, lang, path } = useI18n()
  const video = !useSyncExternalStore(subscribeMotion, reduceMotion, () => false)
  const showStats = stats.length >= 2
  const frame = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [statsOn, setStatsOn] = useState(false)

  // The numbers roll in once the page is actually visible: right after the launch intro, if it plays.
  useEffect(() => {
    const html = document.documentElement
    let timer = 0
    const check = () => {
      if (html.classList.contains('intro')) return
      observer.disconnect()
      timer = window.setTimeout(() => setStatsOn(true), 350)
    }
    const observer = new MutationObserver(check)
    observer.observe(html, { attributes: true, attributeFilter: ['class'] })
    check()
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  // Scroll: the full-screen video shrinks into a rounded card while the text drifts up and fades.
  useEffect(() => {
    if (reduceMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)))
      if (frame.current) {
        frame.current.style.transform = `scale(${1 - p * 0.08})`
        frame.current.style.borderRadius = `${p * 40}px`
      }
      if (content.current) {
        content.current.style.opacity = String(Math.max(0, 1 - p * 1.3))
        content.current.style.transform = `translateY(${p * -70}px)`
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      aria-labelledby="page-title"
      className="relative -mt-28 mx-[calc(50%-50vw)] h-[100svh] min-h-[38rem] text-white sm:-mt-32"
    >
      <div
        ref={frame}
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-[#002a45] will-change-transform"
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
        {/* Light overlays: the video stays clear; just enough tint, vignette and top/bottom shade
            for the navbar, the title and the stats to read (the text also has its own shadow). */}
        <div className="absolute inset-0 bg-[#002a45]/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,34,56,0.05)_0%,rgba(0,20,36,0.5)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a2c]/55 via-transparent to-[#001a2c]/60" />
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <div
        ref={content}
        className="hero-content relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 pb-28 pt-24 text-center [text-shadow:0_1px_3px_rgba(0,15,30,0.55),0_2px_18px_rgba(0,20,40,0.6)]"
      >
        <h1
          id="page-title"
          style={{ '--d': '120ms' } as CSSProperties}
          className="hero-rise font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {t.chapter.name}
          <span className="block text-cs-orange">{t.chapter.chapter}</span>
        </h1>

        <p style={{ '--d': '200ms' } as CSSProperties} className="hero-rise mt-3 font-script text-5xl leading-tight text-white sm:text-6xl lg:text-7xl">
          {t.chapter.slogan}
        </p>

        <div style={{ '--d': '360ms' } as CSSProperties} className="hero-rise mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to={path('/events')}
            className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-6 py-3 font-display text-sm font-bold text-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffb83d]"
          >
            {t.hero.ctaPrimary}
            <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`/${lang}#join`}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-3 font-display text-sm font-bold text-white backdrop-blur transition-colors duration-200 hover:bg-white/15"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      {showStats && (
        <dl className="absolute inset-x-0 bottom-0 z-10 mx-auto hidden max-w-4xl grid-cols-4 gap-6 border-t border-white/15 px-5 py-5 text-white sm:grid">
          {stats.map((stat, i) => (
            <div
              key={stat.label.en}
              className={`flex flex-col items-center gap-0.5 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                statsOn ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: `${i * 140}ms` }}
            >
              <dd className="order-1 flex flex-col items-center gap-1 font-display text-2xl font-extrabold tabular-nums sm:text-3xl">
                <Odometer value={stat.value} suffix={stat.suffix} run={statsOn} delay={i * 140} />
                {/* An orange line sweeps under each number as it lands */}
                <span
                  aria-hidden="true"
                  className={`h-0.5 rounded-full bg-gradient-to-r from-cs-orange to-[#ffb83d] transition-[width] duration-500 ease-out motion-reduce:transition-none ${statsOn ? 'w-8' : 'w-0'}`}
                  style={{ transitionDelay: `${i * 140 + 1100}ms` }}
                />
              </dd>
              <dt className="order-2 mt-1 text-[11px] font-medium uppercase tracking-wider text-white/70">{stat.label[lang]}</dt>
            </div>
          ))}
        </dl>
      )}

      <a
        href={`/${lang}#about-heading`}
        aria-label={t.hero.scroll}
        className="scroll-cue absolute bottom-24 left-1/2 z-10 flex h-8 w-5 after:absolute after:-inset-3 -translate-x-1/2 justify-center rounded-full border border-white/50 pt-1.5 sm:bottom-28"
      >
        <span className="h-1.5 w-0.5 rounded bg-white/80" />
      </a>

      <HeroIntro />
    </section>
  )
}
