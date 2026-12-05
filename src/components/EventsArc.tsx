import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { FaArrowDown, FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import type { EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'

const VISIBLE = 4.6 // cards rendered on each side of the centre
const AUTO_MS = 4200

/** Signed shortest distance from `pos` to card `i` on a ring of `n` cards. */
const ringOffset = (i: number, pos: number, n: number) => {
  const d = (((i - pos) % n) + n) % n
  return d > n / 2 ? d - n : d
}
const mod = (v: number, n: number) => ((Math.round(v) % n) + n) % n

/**
 * Event photos on the inside of a curved wall: the side cards turn toward the
 * viewer and come closer, like a panorama. Cards left of centre are halftone
 * black & white, cards on the right are in colour, and the centre card is split
 * by a glowing line, so every photo "develops" as it passes the middle.
 * Auto-advances while in view; drag/swipe, arrows, keyboard or a click picks an event.
 */
export default function EventsArc({
  items,
  index,
  onChange,
  onOpen,
}: {
  items: EventItem[]
  index: number
  onChange: (i: number) => void
  /** Clicking the centred card (or "See the details") jumps to the spread below. */
  onOpen: () => void
}) {
  const { t, lang } = useI18n()
  const n = items.length
  const [pos, setPos] = useState(index)
  const target = useRef(index)
  const posRef = useRef(index)
  const raf = useRef(0)
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  // Only auto-advance while the wall is mostly on screen, so the spotlight
  // below stays put while someone is reading it.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const animate = () => {
    cancelAnimationFrame(raf.current)
    const step = () => {
      const diff = target.current - posRef.current
      if (Math.abs(diff) < 0.001) {
        posRef.current = target.current
        setPos(target.current)
        return
      }
      posRef.current += diff * 0.11
      setPos(posRef.current)
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const go = (to: number) => {
    target.current = to
    onChange(mod(to, n))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      posRef.current = to
      setPos(to)
    } else animate()
  }

  // Follow selections made outside the arc (e.g. spotlight arrows).
  useEffect(() => {
    if (mod(target.current, n) === index) return
    go(target.current + ringOffset(index, target.current, n))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  useEffect(() => {
    if (paused || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (!document.hidden) go(target.current + 1)
    }, AUTO_MS)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, inView, n])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  // Trackpad / mouse-wheel swipe: horizontal scroll (or Shift + wheel) moves
  // one card per gesture; plain vertical scrolling still scrolls the page.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    let acc = 0
    let lock = 0
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (!dx) return
      e.preventDefault()
      if (Date.now() < lock) return
      acc += dx
      if (Math.abs(acc) > 40) {
        go(target.current + Math.sign(acc))
        acc = 0
        lock = Date.now() + 320
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n])

  const stepPx = () => {
    const card = stage.current?.querySelector<HTMLElement>('[data-card]')
    return (card?.offsetWidth ?? 200) * 1.08
  }

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.preventDefault() // no native image drag / text selection while swiping with the mouse
    cancelAnimationFrame(raf.current)
    drag.current = { x: e.clientX, start: posRef.current, moved: false }
    dragged.current = false
  }
  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 6 && !d.moved) {
      d.moved = true
      setPaused(true)
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    if (d.moved) {
      posRef.current = d.start - dx / stepPx()
      setPos(posRef.current)
    }
  }
  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    dragged.current = Boolean(d?.moved)
    if (d?.moved) go(Math.round(posRef.current))
    else if (d && Math.abs(posRef.current - target.current) > 0.001) animate()
  }

  const active = items[index]

  return (
    <div
      className="relative mx-[calc(50%-50vw)] overflow-hidden pb-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Glow under the centre card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[min(60rem,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(250,164,26,0.35),rgba(240,90,26,0.12)_55%,transparent)] blur-2xl"
      />

      <div
        ref={stage}
        role="group"
        aria-roledescription="carousel"
        aria-label={t.events.browse}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(target.current - 1)
          if (e.key === 'ArrowRight') go(target.current + 1)
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative h-[clamp(21rem,40vw,32rem)] cursor-grab touch-pan-y select-none outline-none [perspective:1100px] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-cs-orange/60"
        style={{ '--w': 'clamp(8.5rem, 15vw, 13.5rem)' } as CSSProperties}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {items.map((ev, i) => {
            const d = ringOffset(i, pos, n)
            const a = Math.abs(d)
            if (a > VISIBLE) return null
            const split = Math.min(100, Math.max(0, 50 - d * 100))
            const focus = Math.max(0, 1 - a) // 1 for the centred card, 0 from one step away
            const transform = `translateX(calc(-50% + ${d} * var(--w) * 1.08 + ${Math.sign(d) * Math.min(a, 1)} * var(--w) * 0.22 + ${Math.sign(d) * a * a * 7}px)) translateY(-50%) translateZ(${Math.min(a * a * 16, 240)}px) rotateY(${Math.max(-58, Math.min(58, -d * 15))}deg) scale(${1 + focus * 0.38})`
            return (
              <button
                key={ev.slug}
                type="button"
                data-card
                tabIndex={-1}
                aria-label={ev.title}
                onClick={() => {
                  if (dragged.current) return
                  if (i === index && a < 0.05) onOpen()
                  else go(target.current + ringOffset(i, target.current, n))
                }}
                className="absolute left-1/2 top-1/2 aspect-[3/4] w-[var(--w)] [backface-visibility:hidden]"
                style={{ transform, opacity: Math.min(1, Math.max(0, VISIBLE - a)), zIndex: Math.round(100 - a * 10) }}
              >
                <span
                  className={`absolute inset-0 overflow-hidden rounded-2xl bg-[#0b1420] shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-1 transition-[box-shadow] ${
                    a < 0.05 ? 'ring-2 ring-cs-orange/80 shadow-[0_0_0_1px_rgba(250,164,26,0.4),0_30px_70px_rgba(240,90,26,0.35)]' : 'ring-white/10'
                  }`}
                >
                  {/* halftone black & white */}
                  <img
                    src={ev.image}
                    alt=""
                    draggable={false}
                    loading={a < 2 ? 'eager' : 'lazy'}
                    width={400}
                    height={533}
                    className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-70 mix-blend-multiply [background-image:radial-gradient(circle,transparent_0.9px,rgba(0,0,0,0.85)_1.5px)] [background-size:4px_4px]"
                  />
                  {/* colour, revealed right of the split */}
                  {split < 100 && (
                    <span className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
                      <img
                        src={ev.image}
                        alt=""
                        draggable={false}
                        width={400}
                        height={533}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </span>
                  )}
                  {split > 0 && split < 100 && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[#ffd27a] shadow-[0_0_10px_2px_rgba(250,164,26,0.9),0_0_40px_8px_rgba(240,90,26,0.55)]"
                      style={{ left: `${split}%` }}
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Caption + controls */}
      <div className="relative mx-auto mt-2 flex max-w-xl items-center justify-between gap-4 px-5 lg:max-w-5xl">
        <button
          type="button"
          onClick={() => go(target.current - 1)}
          aria-label={t.events.prev}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface/80 text-fg backdrop-blur transition-colors hover:border-cs-orange hover:text-cs-orange"
        >
          <FaArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <p aria-live="polite" className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cs-orange">{t.events.showing}</span>
            <span className="block truncate font-display text-base font-bold text-fg sm:text-lg">{active?.title}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-subtle">
              {active && formatEventDate(active.date, active.endDate, lang)} · {String(index + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}
            </span>
          </p>
          <button
            type="button"
            onClick={onOpen}
            className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-5 py-2 font-display text-sm font-bold text-slate-900 shadow-[0_8px_24px_rgba(250,164,26,0.35)] transition-transform hover:-translate-y-0.5"
          >
            {t.events.details}
            <FaArrowDown aria-hidden="true" className="h-3 w-3 animate-bounce" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => go(target.current + 1)}
          aria-label={t.events.next}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface/80 text-fg backdrop-blur transition-colors hover:border-cs-orange hover:text-cs-orange"
        >
          <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
