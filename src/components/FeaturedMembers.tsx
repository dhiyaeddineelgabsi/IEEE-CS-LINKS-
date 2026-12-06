import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { featuredMembers } from '../data/members'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'
import { play } from '../lib/sound'

const mod = (a: number, n: number) => ((a % n) + n) % n

/**
 * Home: members of the month, their posters laid out as a cover flow with the
 * name and title centred under the front one. It moves on its own (never with
 * reduced motion), pausing while hovered or focused and stopping once the
 * visitor clicks a side poster, swipes or uses the arrow keys.
 */
export default function FeaturedMembers() {
  const { t } = useI18n()
  const c = t.featuredMembers
  const n = featuredMembers.length
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  // paused while the pointer or focus is on the section
  const [hold, setHold] = useState(false)
  const drag = useRef<number | null>(null)

  // start playing after mount, unless the visitor prefers reduced motion
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
  }, [])

  // move to the next member every few seconds while playing and not held
  useEffect(() => {
    if (!playing || hold || n < 2) return
    const id = window.setTimeout(() => setActive((v) => mod(v + 1, n)), 4500)
    return () => window.clearTimeout(id)
  }, [playing, hold, active, n])

  if (n === 0) return null
  const go = (i: number) => setActive(mod(i, n))

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(active + 1)
    else if (e.key === 'ArrowLeft') go(active - 1)
    else return
    play('swipe')
    e.preventDefault()
  }

  return (
    <section
      aria-labelledby="featured-members-heading"
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      className="flex flex-col gap-8"
    >
      <SectionTitle id="featured-members-heading" intro={c.intro}>
        {c.title}
      </SectionTitle>

      <div className="relative overflow-hidden pb-2 pt-4">
        {/* cover flow */}
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label={c.title}
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={(e) => (drag.current = e.clientX)}
          onPointerUp={(e) => {
            if (drag.current === null) return
            const dx = e.clientX - drag.current
            drag.current = null
            if (Math.abs(dx) > 40) {
              setPlaying(false)
              play('swipe')
              go(active + (dx < 0 ? 1 : -1))
            }
          }}
          className="relative mx-auto h-[19rem] max-w-5xl touch-pan-y select-none [perspective:1400px] focus-visible:outline-none sm:h-[23rem]"
        >
          {featuredMembers.map((m, i) => {
            let d = mod(i - active, n)
            if (d > n / 2) d -= n
            const a = Math.abs(d)
            const hidden = a > 2
            return (
              <button
                key={m.poster}
                type="button"
                tabIndex={-1}
                aria-hidden={d !== 0 || undefined}
                data-sound="swipe" onClick={() => {
                  if (d !== 0) {
                    setPlaying(false)
                    go(i)
                  }
                }}
                className={`group absolute left-1/2 top-0 w-56 text-center transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none sm:w-72 ${
                  hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
                style={{
                  transform: `translateX(calc(-50% + ${d * 66}%)) translateY(${a * 5}%) translateZ(${-a * 120}px) rotateY(${-d * 14}deg) scale(${1 - a * 0.12})`,
                  zIndex: 10 - a,
                  filter: a ? `brightness(${1 - a * 0.18})` : undefined,
                }}
              >
                <img
                  src={m.poster}
                  alt={d === 0 ? `${c.kinds[m.kind]} · ${m.name}` : ''}
                  width={800}
                  height={800}
                  loading="lazy"
                  draggable={false}
                  className={`aspect-square w-full rounded-2xl border border-line object-cover shadow-lg transition-shadow duration-300 ${d === 0 ? 'shadow-xl' : ''}`}
                />
                <span className={`mt-3 block px-1 transition-opacity duration-500 ${a ? 'opacity-0' : 'opacity-100'}`}>
                  <span className="block font-display text-sm font-extrabold text-fg">{m.name}</span>
                  <span className="block text-xs font-semibold text-warn">{c.kinds[m.kind]}</span>
                </span>
              </button>
            )
          })}
        </div>

      </div>
    </section>
  )
}
