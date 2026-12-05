import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

/**
 * Where each column's capital sits in /pillars/columns.webp (% of the image),
 * used for the hover glow, and where its text goes on desktop.
 */
const spots = [
  { glow: { left: '36%', top: '5%' }, text: 'right-[calc(50%+12.5rem)] top-[3%] text-right', line: 'left-full' },
  { glow: { left: '66%', top: '27%' }, text: 'left-[calc(50%+13rem)] top-[24%] text-left', line: 'right-full' },
  { glow: { left: '34%', top: '60%' }, text: 'right-[calc(50%+12.5rem)] top-[55%] text-right', line: 'left-full' },
]

/**
 * "What we do" as three classical columns, one per pillar (learn, practice,
 * connect), with each pillar's text pointing at its capital. The columns rise
 * into view on scroll; hovering a pillar lights up its capital.
 */
export default function Pillars() {
  const { t } = useI18n()
  const { ref, seen } = useInView<HTMLDivElement>()
  const [active, setActive] = useState(-1)
  const items = [t.pillars.learn, t.pillars.practice, t.pillars.connect]

  const columns = (className: string) => (
    <div className={`relative aspect-[900/1560] ${className}`}>
      {spots.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute h-[18%] w-[70%] -translate-x-1/2 -translate-y-1/4 rounded-full bg-cs-orange/40 blur-3xl transition-opacity duration-500"
          style={{ ...s.glow, opacity: active === i ? 1 : 0 }}
        />
      ))}
      <img
        src="/pillars/columns.webp"
        alt=""
        width={900}
        height={1560}
        loading="lazy"
        className={`relative h-full w-full object-contain [mask-image:linear-gradient(to_bottom,black_78%,transparent)] transition-[clip-path,transform] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          seen ? '[clip-path:inset(0_0_0_0)]' : 'translate-y-10 [clip-path:inset(100%_0_0_0)]'
        }`}
      />
    </div>
  )

  return (
    <section aria-labelledby="pillars-heading" className="flex flex-col gap-6">
      <SectionTitle id="pillars-heading">{t.home.pillars}</SectionTitle>

      <div ref={ref} className="relative">
        {/* Giant faint word behind the columns */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[30%] select-none text-center font-display text-[18vw] font-extrabold uppercase leading-none tracking-tighter text-fg/[0.04] lg:text-[11rem]"
        >
          {t.pillars.watermark}
        </span>

        {/* Desktop: columns in the middle, texts pointing at their capitals */}
        <div className="relative hidden h-[44rem] md:block">
          {columns('absolute left-1/2 top-0 h-full -translate-x-1/2')}
          {items.map((item, i) => (
            <div
              key={item.title}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(-1)}
              className={`absolute w-[16rem] cursor-default transition-all duration-700 lg:w-[19rem] ${spots[i].text} ${
                seen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: `${600 + i * 220}ms` }}
            >
              <span
                aria-hidden="true"
                className={`absolute top-9 h-px bg-gradient-to-r from-cs-orange to-brand transition-all duration-700 ${spots[i].line} ${
                  seen ? 'w-10 lg:w-16' : 'w-0'
                }`}
                style={{ transitionDelay: `${900 + i * 220}ms` }}
              />
              <p className="font-mono text-[11px] tracking-[0.3em] text-subtle">0{i + 1} / 03</p>
              <h3
                className={`mt-1 font-display text-3xl font-extrabold tracking-tight transition-colors duration-300 lg:text-4xl ${
                  active === i ? 'text-cs-orange' : 'text-fg'
                }`}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Phones: columns on top, pillars listed below */}
        <div className="relative flex flex-col items-center gap-8 md:hidden">
          {columns('h-80')}
          <ol className="flex w-full flex-col gap-5">
            {items.map((item, i) => (
              <li key={item.title} className="border-l-2 border-cs-orange/70 pl-4">
                <p className="font-mono text-[11px] tracking-[0.3em] text-subtle">0{i + 1} / 03</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-fg">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
