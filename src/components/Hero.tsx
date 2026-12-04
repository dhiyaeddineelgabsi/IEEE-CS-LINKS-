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
    <span key={i} className="tag-swap inline-block">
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
      className="relative -mt-28 mx-[calc(50%-50vw)] flex min-h-[92svh] items-center overflow-hidden bg-[#0b0b0b] text-[#f5f1e8] sm:-mt-32"
    >
      <div aria-hidden="true" className="absolute inset-0">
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
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-[#0b0b0b]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-16 pt-36 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:pt-40">
        <span style={{ '--d': '80ms' } as CSSProperties} className="hero-rise inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85 backdrop-blur">
          <IoLocationSharp aria-hidden="true" className="h-3.5 w-3.5 text-cs-orange" />
          {t.hero.eyebrow}
        </span>

        <h1
          id="page-title"
          style={{ '--d': '200ms' } as CSSProperties}
          className="hero-rise heading-xl mt-6 text-[clamp(3.6rem,15vw,11.5rem)] leading-[0.85]"
        >
          IEEE CS <span className="text-cs-orange">ENIT</span>
          <span className="sr-only"> — {t.chapter.name} {t.chapter.chapter}</span>
        </h1>

        <p
          style={{ '--d': '340ms' } as CSSProperties}
          className="hero-rise mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
        >
          {t.hero.tagline}
        </p>
        <p
          aria-hidden="true"
          style={{ '--d': '440ms' } as CSSProperties}
          className="hero-rise marker mt-2 h-8 text-xl"
        >
          <RotatingWord words={t.hero.words} />
        </p>

        <div
          style={{ '--d': '540ms' } as CSSProperties}
          className="hero-rise mt-7 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            to={path('/events')}
            className="group inline-flex items-center gap-2 rounded-md bg-cs-orange px-6 py-3 font-display text-base font-bold text-[#0b0b0b] shadow-[4px_4px_0_#f5f1e8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#f5f1e8]"
          >
            {t.hero.ctaPrimary}
            <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`/${lang}#join`}
            className="inline-flex items-center gap-2 rounded-md border border-white/50 px-6 py-3 font-display text-base font-bold text-white transition-colors duration-200 hover:bg-white/10"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        {showStats && (
          <dl
            style={{ '--d': '680ms' } as CSSProperties}
            className="hero-rise mt-14 grid w-full max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-7 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label.en} className="flex flex-col items-center gap-1">
                <dd className="heading-xl order-1 text-3xl tabular-nums sm:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="order-2 text-[11px] font-medium uppercase tracking-wider text-white/65">
                  {stat.label[lang]}
                </dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
