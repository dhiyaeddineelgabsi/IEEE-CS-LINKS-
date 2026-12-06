import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

/**
 * Where each column's capital sits in /pillars/columns.webp (% of the image),
 * used for the hover glow. The side columns are shorter: their capitals start
 * ~35% down the image, i.e. ~15% of its width, hence the longer side lines.
 */
const spots = [
  { glow: { left: '11%', top: '50%', width: '26%' }, line: 'h-[calc(2.5rem+15cqw)] -mb-[15cqw]' },
  { glow: { left: '50%', top: '22%', width: '55%' }, line: 'h-10' },
  { glow: { left: '89%', top: '50%', width: '26%' }, line: 'h-[calc(2.5rem+15cqw)] -mb-[15cqw]' },
]

/**
 * "What we do" as three classical columns, one per pillar (learn, practice,
 * connect), each pillar's text standing above its capital with a line dropping
 * onto it. The columns rise into view on scroll; hovering a pillar lights up
 * its capital.
 */
export default function Pillars() {
  const { t } = useI18n()
  const { ref, seen } = useInView<HTMLDivElement>()
  const [active, setActive] = useState(-1)
  const items = [t.pillars.learn, t.pillars.practice, t.pillars.connect]

  const columns = (
    <div className="relative aspect-[659/282] w-full">
      {spots.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute h-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cs-orange/40 blur-3xl transition-opacity duration-500"
          style={{ ...s.glow, opacity: active === i ? 1 : 0 }}
        />
      ))}
      <img
        src="/pillars/columns.webp"
        alt=""
        width={659}
        height={282}
        loading="lazy"
        className={`relative h-full w-full object-contain [mask-image:linear-gradient(to_bottom,black_70%,transparent)] transition-[clip-path,transform] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
          className="pointer-events-none absolute inset-x-0 top-[38%] select-none text-center font-display text-[18vw] font-extrabold uppercase leading-none tracking-tighter text-fg/[0.04] lg:text-[11rem]"
        >
          {t.pillars.watermark}
        </span>

        {/* Desktop: each pillar's text above its column, a line dropping onto the capital */}
        <div className="@container relative mx-auto hidden w-full max-w-3xl md:block">
          <div className="relative z-10 grid grid-cols-[22%_56%_22%] items-end">
            {items.map((item, i) => (
              <div
                key={item.title}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(-1)}
                className="flex cursor-default flex-col items-center"
              >
                <div
                  className={`w-[14rem] text-center transition-all duration-700 lg:w-[16rem] ${
                    seen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${600 + i * 220}ms` }}
                >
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
                <div className={`mt-4 flex items-start ${spots[i].line}`}>
                  <span
                    aria-hidden="true"
                    className={`block w-px bg-gradient-to-b from-brand to-cs-orange transition-all duration-700 ${
                      seen ? 'h-full' : 'h-0'
                    }`}
                    style={{ transitionDelay: `${900 + i * 220}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {columns}
        </div>

        {/* Phones: columns on top, pillars listed below */}
        <div className="relative flex flex-col items-center gap-8 md:hidden">
          {columns}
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
