import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n'

type Props = {
  /** Years in chronological order, e.g. ['2018', …, '2026']. */
  years: string[]
  /** Number of events per year (drives the brightness of each beam). */
  counts: Record<string, number>
  selected: string
  onSelect: (year: string) => void
  labelledBy: string
  /** Dark rounded box (About page). Unframed, it sits straight on the page and follows the theme. */
  framed?: boolean
  /** Caption in the top-left corner; `null` hides it. */
  hint?: string | null
}

const BEAM = 'rgba(143, 208, 247,'
const BEAM_LIGHT = 'rgba(0, 98, 155,'
const ORANGE = 'rgba(250, 164, 26,'

/** Horizontal position (0–1) of the beam for year `i` out of `n`. */
const beamX = (i: number, n: number) => {
  const gap = Math.min(0.105, 0.86 / Math.max(1, n - 1))
  return 0.5 + (i - (n - 1) / 2) * gap
}

/**
 * The chapter's history as a tesseract: every beam is a year that converges to a
 * vanishing point; the selected year glows. The canvas is decorative — the year
 * buttons below it carry the semantics and keyboard support.
 */
export default function Tesseract({ years, counts, selected, onSelect, labelledBy, framed = true, hint }: Props) {
  const { t } = useI18n()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const state = useRef({ selected, hover: -1, mx: 0.5, my: 0.5 })
  const redraw = useRef<() => void>(() => {})
  const max = Math.max(1, ...years.map((y) => counts[y] ?? 0))

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let cx = 0
    let cy = 0
    const n = years.length

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const s = state.current
      const tt = still ? 0 : time / 1000
      cx += ((s.mx - 0.5) * 0.12 - cx) * 0.05
      cy += ((s.my - 0.5) * 0.12 - cy) * 0.05
      const vx = w * (0.5 - cx)
      const vy = h * (0.46 - cy)
      ctx.clearRect(0, 0, w, h)
      // Unframed on a light page, the beams switch to IEEE blue to stay visible.
      const beam = !framed && !document.documentElement.classList.contains('dark') ? BEAM_LIGHT : BEAM

      // Receding frames (the "rooms" of the tesseract).
      for (let k = 0; k < 12; k++) {
        const z = (k / 12 + tt * 0.035) % 1
        const sc = 0.08 + z * 1.15
        ctx.strokeStyle = `${beam} ${(z * 0.28).toFixed(3)})`
        ctx.lineWidth = 1
        ctx.strokeRect(vx - (w / 2) * sc, vy - (h / 2) * sc, w * sc, h * sc)
      }

      years.forEach((year, i) => {
        const x = w * beamX(i, n)
        const on = year === s.selected
        const hot = i === s.hover
        const weight = (counts[year] ?? 0) / max
        const col = on || hot ? ORANGE : beam
        const midX = vx + (x - vx) * 0.16
        for (let strand = -1; strand <= 1; strand++) {
          ctx.strokeStyle = `${col} ${(on ? 0.9 : hot ? 0.75 : 0.25 + weight * 0.4) - Math.abs(strand) * 0.2})`
          ctx.lineWidth = on ? 2.2 : 1.2
          ctx.beginPath()
          ctx.moveTo(x + strand * 4, 0)
          ctx.lineTo(midX + strand * 1.5, vy)
          ctx.lineTo(x + strand * 4, h - 34)
          ctx.stroke()
        }
        // Particles flowing along the beam toward the vanishing point.
        if (!still) {
          for (let q = 0; q < 4; q++) {
            const u = (tt * 0.22 + q / 4 + i * 0.07) % 1
            ctx.fillStyle = `${col} ${((1 - u) * (on ? 1 : 0.6)).toFixed(3)})`
            ctx.fillRect(x + (midX - x) * u - 1, vy * u, 2, 2)
          }
        }
      })
    }

    const loop = (time: number) => {
      draw(time)
      raf = requestAnimationFrame(loop)
    }
    redraw.current = () => still && visible && draw(0)
    const start = () => {
      cancelAnimationFrame(raf)
      if (!visible || document.hidden) return
      if (still) draw(0)
      else raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })
    io.observe(canvas)

    const nearest = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      state.current.mx = px
      state.current.my = (e.clientY - r.top) / r.height
      let best = -1
      let bestD = 0.04
      years.forEach((_, i) => {
        const d = Math.abs(beamX(i, n) - px)
        if (d < bestD) {
          bestD = d
          best = i
        }
      })
      return best
    }
    const onMove = (e: PointerEvent) => {
      state.current.hover = nearest(e)
      canvas.style.cursor = state.current.hover >= 0 ? 'pointer' : 'default'
      if (still) draw(0)
    }
    const onLeave = () => {
      state.current.hover = -1
      state.current.mx = 0.5
      state.current.my = 0.5
      if (still) draw(0)
    }
    const onClick = (e: PointerEvent) => {
      const i = nearest(e)
      if (i >= 0) onSelect(years[i])
    }

    resize()
    start()
    const onResize = () => {
      resize()
      start()
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', start)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', start)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('click', onClick)
    }
  }, [years, counts, max, onSelect, framed])

  // The animation loop reads the selection from the ref; still frames are redrawn here.
  useEffect(() => {
    state.current.selected = selected
    redraw.current()
  }, [selected])

  return (
    <div
      className={
        framed
          ? 'relative overflow-hidden rounded-2xl border border-[#1e2c46] bg-[#04070e] shadow-[0_20px_60px_rgba(0,20,40,0.45)]'
          : 'relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]'
      }
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-72 w-full sm:h-96" />
      {hint !== null && (
        <p className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 sm:left-5 sm:top-4">
          {hint ?? t.about.tesseractHint}
        </p>
      )}
      <div role="group" aria-labelledby={labelledBy} className="absolute inset-x-0 bottom-0 h-10">
        {years.map((year, i) => {
          const on = year === selected
          return (
            <button
              key={year}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(year)}
              style={{ left: `${beamX(i, years.length) * 100}%` }}
              className={`absolute bottom-2 -translate-x-1/2 rounded-md px-1 py-0.5 font-mono after:absolute after:-inset-x-0.5 after:-inset-y-2.5 text-[11px] transition-all sm:px-1.5 sm:text-sm ${
                on
                  ? 'scale-110 font-bold text-[#faa41a]'
                  : framed
                    ? 'text-white/70 hover:text-white'
                    : 'text-muted hover:text-fg'
              }`}
            >
              {year}
            </button>
          )
        })}
      </div>
    </div>
  )
}
