import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

type Order = 'plain' | 'scroll' | 'leaf'

/** Capital (top of the column) for each "order": plain slab, scroll volutes, leaves. */
function Capital({ order, fill }: { order: Order; fill: string }) {
  if (order === 'plain') {
    return (
      <g>
        <rect x="16" y="0" width="168" height="20" rx="2" fill={fill} />
        <path d="M30 20 C 50 44, 150 44, 170 20 Z" fill={fill} />
        <rect x="42" y="40" width="116" height="8" fill={fill} />
      </g>
    )
  }
  if (order === 'scroll') {
    return (
      <g>
        <rect x="10" y="0" width="180" height="10" rx="2" fill={fill} />
        <rect x="26" y="10" width="148" height="24" fill={fill} />
        {[34, 166].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="34" r="24" fill={fill} />
            {[18, 12, 6].map((r) => (
              <circle key={r} cx={cx} cy="34" r={r} fill="none" stroke="var(--col-line)" strokeWidth="2" />
            ))}
          </g>
        ))}
        <path d="M58 40 h84" stroke="var(--col-line)" strokeWidth="2" />
        <rect x="40" y="56" width="120" height="10" fill={fill} />
      </g>
    )
  }
  return (
    <g>
      <path d="M6 0 H194 L184 12 H16 Z" fill={fill} />
      <path d="M40 12 C 30 50, 44 76, 52 86 H148 C 156 76, 170 50, 160 12 Z" fill={fill} />
      {[0, 1].map((row) =>
        [0, 1, 2, 3, 4].map((k) => {
          const x = 48 + k * 26 + (row ? 13 : 0)
          const y = row ? 40 : 58
          return row && k === 4 ? null : (
            <path
              key={`${row}-${k}`}
              d={`M${x - 13} ${y + 28} C ${x - 14} ${y + 6}, ${x - 4} ${y - 6}, ${x} ${y - 10} C ${x + 4} ${y - 6}, ${x + 14} ${y + 6}, ${x + 13} ${y + 28} Z`}
              fill={fill}
              stroke="var(--col-line)"
              strokeWidth="1.5"
            />
          )
        }),
      )}
      {[22, 178].map((cx) => (
        <circle key={cx} cx={cx} cy="20" r="10" fill="none" stroke="var(--col-line)" strokeWidth="2" />
      ))}
      <rect x="44" y="86" width="112" height="8" fill={fill} />
    </g>
  )
}

const capH: Record<Order, number> = { plain: 48, scroll: 66, leaf: 94 }

/** One column drawn in SVG; the event photo shows through the shaft on hover. */
function Column({ order, photo, height, active, id }: { order: Order; photo: string; height: number; active: boolean; id: string }) {
  const top = capH[order]
  const baseY = height - 26
  const fill = `url(#stone-${id})`
  const flutes = Array.from({ length: 9 }, (_, i) => 52 + i * 12)
  return (
    <svg
      viewBox={`0 0 200 ${height}`}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className="h-full w-full overflow-visible drop-shadow-[0_18px_30px_rgba(0,30,60,0.35)]"
    >
      <defs>
        <linearGradient id={`stone-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="var(--col-dark)" />
          <stop offset="0.35" stopColor="var(--col-light)" />
          <stop offset="0.7" stopColor="var(--col-mid)" />
          <stop offset="1" stopColor="var(--col-dark)" />
        </linearGradient>
        <clipPath id={`shaft-${id}`}>
          <path d={`M44 ${top} H156 L152 ${baseY} H48 Z`} />
        </clipPath>
      </defs>
      <Capital order={order} fill={fill} />
      <path d={`M44 ${top} H156 L152 ${baseY} H48 Z`} fill={fill} />
      <g clipPath={`url(#shaft-${id})`}>
        <image
          href={photo}
          x="30"
          y={top}
          width="140"
          height={baseY - top}
          preserveAspectRatio="xMidYMid slice"
          className="transition-opacity duration-500"
          style={{ opacity: active ? 0.9 : 0 }}
        />
        <rect x="40" y={top} width="120" height={baseY - top} fill="#00629b" className="mix-blend-multiply transition-opacity duration-500" style={{ opacity: active ? 0.35 : 0 }} />
      </g>
      {flutes.map((x) => (
        <line key={x} x1={x} y1={top + 4} x2={x + (x < 100 ? 1 : -1)} y2={baseY - 4} stroke="var(--col-line)" strokeWidth="2" strokeLinecap="round" opacity={active ? 0.45 : 0.8} />
      ))}
      <rect x="38" y={baseY} width="124" height="10" fill={fill} />
      <rect x="28" y={baseY + 10} width="144" height="16" rx="2" fill={fill} />
      <rect x="40" y={top - 2} width="120" height="4" fill={active ? '#faa41a' : 'var(--col-mid)'} className="transition-colors duration-300" />
    </svg>
  )
}

const pillars: { order: Order; photo: string; viewH: number }[] = [
  { order: 'plain', photo: '/events/im4.webp', viewH: 560 },
  { order: 'scroll', photo: '/events/imxt2.webp', viewH: 440 },
  { order: 'leaf', photo: '/events/im11.webp', viewH: 330 },
]

// Desktop placement (in % of the stage): back-left tall, middle-right, front-left short.
const place = [
  { col: 'left-[24%] top-0 h-full w-[24%] z-10', text: 'left-0 top-[9%] w-[22%] text-right' },
  { col: 'left-[41%] top-[21%] h-[79%] w-[24%] z-20', text: 'left-[67%] top-[30%] w-[30%] text-left' },
  { col: 'left-[30%] top-[41%] h-[59%] w-[25%] z-30', text: 'left-0 top-[60%] w-[28%] text-right' },
]

/**
 * "What we do" as three classical columns, one per pillar, each with its own
 * capital. They rise from the ground in turn; hovering a column or its text
 * lights it up and shows an event photo through the shaft.
 */
export default function Pillars() {
  const { t } = useI18n()
  const { ref, seen } = useInView<HTMLDivElement>()
  const [active, setActive] = useState(-1)
  const items = [t.pillars.learn, t.pillars.practice, t.pillars.connect]

  return (
    <section aria-labelledby="pillars-heading" className="pillars-stone flex flex-col gap-6">
      <SectionTitle id="pillars-heading">{t.home.pillars}</SectionTitle>

      {/* Desktop stage */}
      <div ref={ref} className="relative hidden h-[40rem] overflow-hidden md:block lg:h-[44rem]">
        <span aria-hidden="true" className="absolute inset-x-[8%] bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
        {pillars.map((p, i) => (
          <div
            key={p.order}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(-1)}
            className={`absolute ${place[i].col} transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${seen ? 'translate-y-0' : 'translate-y-full'}`}
            style={{ transitionDelay: `${i * 220}ms` }}
          >
            <Column order={p.order} photo={p.photo} height={p.viewH} active={active === i} id={`d${i}`} />
          </div>
        ))}
        {items.map((item, i) => (
          <div
            key={item.title}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(-1)}
            className={`absolute ${place[i].text} transition-all duration-700 ${seen ? 'opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: `${500 + i * 220}ms` }}
          >
            <p className="font-mono text-[11px] tracking-[0.3em] text-subtle">0{i + 1} / 03</p>
            <h3 className={`mt-1 font-display text-3xl font-extrabold tracking-tight transition-colors lg:text-4xl ${active === i ? 'text-cs-orange' : 'text-fg'}`}>
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Phones: one column per row, text beside it */}
      <ol className="flex flex-col gap-8 md:hidden">
        {items.map((item, i) => (
          <li key={item.title} className="grid grid-cols-[5.5rem_1fr] items-end gap-4">
            <div className="h-52">
              <Column order={pillars[i].order} photo={pillars[i].photo} height={pillars[i].viewH} active={false} id={`m${i}`} />
            </div>
            <div className="pb-4">
              <p className="font-mono text-[11px] tracking-[0.3em] text-subtle">0{i + 1} / 03</p>
              <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-fg">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
