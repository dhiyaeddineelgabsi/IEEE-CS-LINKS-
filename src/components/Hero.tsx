import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { stats } from '../data/site'
import { useI18n } from '../i18n'
import CountUp from './CountUp'

export default function Hero() {
  const { t, lang, path } = useI18n()
  const showStats = stats.length >= 2

  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#002a45] via-[#00497a] to-brand-solid px-6 py-12 text-center text-white shadow-[0_20px_50px_rgba(0,73,122,0.35)] sm:px-10 sm:py-16"
    >
      <img
        src="/events/techx/9931.webp"
        alt=""
        aria-hidden="true"
        width={1600}
        height={898}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cs-orange/25 blur-3xl"
      />

      <div className="relative flex flex-col items-center">
        <img
          src="/cs-logo-white.png"
          alt=""
          width={820}
          height={307}
          className="h-auto w-52 sm:w-64"
        />

        <span className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/90">
          <IoLocationSharp aria-hidden="true" className="h-3.5 w-3.5 text-cs-orange" />
          {t.hero.eyebrow}
        </span>

        <h1
          id="page-title"
          className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl"
        >
          {t.chapter.name}{' '}
          <span className="block text-cs-orange">{t.chapter.chapter}</span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          {t.hero.tagline}
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to={path('/workshops')}
            className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-6 py-3 font-display text-sm font-bold text-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffb83d]"
          >
            {t.hero.ctaPrimary}
            <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`/${lang}#follow`}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 font-display text-sm font-bold text-white transition-colors duration-200 hover:bg-white/10"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        {showStats && (
          <dl className="mt-12 grid w-full max-w-2xl grid-cols-2 gap-6 border-t border-white/20 pt-8 sm:grid-cols-4">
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
    </section>
  )
}
