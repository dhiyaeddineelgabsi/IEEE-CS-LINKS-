import { useEffect, useRef, type CSSProperties } from 'react'

interface Spark {
  x: number
  y: number
  vy: number
  r: number
  phase: number
  floor: boolean
}

/**
 * A stage spotlight: a soft golden cone (as wide as `topWidth` at the top,
 * the full box at the bottom), gold dust drifting down through it, and a
 * glowing pool of sparkles where it lands. Purely decorative; size and place it
 * with `className` (it fills its box). The dust is drawn on a canvas after
 * mount (SSR-safe), only animates while on screen, and stays still with
 * reduced motion.
 */
export default function GoldBeam({
  topWidth = '2.5rem',
  floor = true,
  className = '',
}: {
  topWidth?: string
  floor?: boolean
  className?: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const sizer = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!el || !cv || !ctx) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let tw = 0
    let sparks: Spark[] = []
    let raf = 0
    let visible = false
    let frame = 0
    let rgb = '255,214,130'

    const widthAt = (y: number) => tw + (w - tw) * (y / h)
    const spawn = (anywhere: boolean): Spark => {
      const y = anywhere ? Math.random() * h * 0.92 : -4
      const spread = (Math.random() + Math.random() - 1) * 0.5 // denser in the middle
      return {
        x: w / 2 + spread * widthAt(Math.max(0, y)) * 0.85,
        y,
        vy: 0.12 + Math.random() * 0.4,
        r: 0.5 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        floor: false,
      }
    }
    const seed = () => {
      const area = w * h
      const falling = Math.min(220, Math.round(area / 3200))
      sparks = Array.from({ length: falling }, () => spawn(true))
      if (floor) {
        const pooled = Math.min(260, Math.round(w / 3))
        for (let i = 0; i < pooled; i++) {
          const a = Math.random() * Math.PI * 2
          const d = Math.pow(Math.random(), 0.7)
          sparks.push({
            x: w / 2 + Math.cos(a) * d * w * 0.46,
            y: h - 2 + Math.sin(a) * d * Math.min(60, h * 0.09),
            vy: 0,
            r: 0.4 + Math.random() * 1.3 * (1 - d * 0.6),
            phase: Math.random() * Math.PI * 2,
            floor: true,
          })
        }
      }
    }
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = el.clientWidth
      h = el.clientHeight
      tw = sizer.current?.offsetWidth ?? 40
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      draw()
    }
    const draw = () => {
      if (frame++ % 60 === 0) rgb = getComputedStyle(el).getPropertyValue('--spark').trim() || rgb
      ctx.clearRect(0, 0, w, h)
      for (const s of sparks) {
        if (!still && !s.floor) {
          s.y += s.vy
          if (s.y > h * 0.96) Object.assign(s, spawn(false))
        }
        s.phase += still ? 0 : 0.03 + s.r * 0.01
        const tw2 = 0.45 + 0.55 * Math.abs(Math.sin(s.phase))
        const fade = s.floor ? 1 : Math.min(1, s.y / (h * 0.15)) * (1 - Math.max(0, s.y - h * 0.8) / (h * 0.2))
        const a = tw2 * Math.max(0, fade)
        ctx.beginPath()
        ctx.fillStyle = `rgba(${rgb},${a * 0.9})`
        ctx.shadowColor = `rgba(${rgb},${a})`
        ctx.shadowBlur = s.r * 4
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !still) raf = requestAnimationFrame(loop)
    })
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    io.observe(el)
    resize()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [floor])

  return (
    <div ref={root} aria-hidden="true" className={`gold-beam pointer-events-none ${className}`} style={{ '--tw': topWidth } as CSSProperties}>
      <span ref={sizer} className="absolute h-0" style={{ width: topWidth }} />
      {/* soft outer cone */}
      <div className="absolute inset-0 [filter:blur(16px)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--beam-hi),var(--beam-mid)_45%,var(--beam-lo)_85%,transparent)] [clip-path:polygon(calc(50%-var(--tw)/2)_0,calc(50%+var(--tw)/2)_0,100%_100%,0_100%)]" />
      </div>
      {/* bright core */}
      <div className="absolute inset-0 [filter:blur(12px)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--beam-core),transparent_75%)] [clip-path:polygon(calc(50%-var(--tw)/3)_0,calc(50%+var(--tw)/3)_0,68%_90%,32%_90%)]" />
      </div>
      {floor && (
        <div className="absolute bottom-0 left-1/2 h-[min(9rem,22%)] w-[90%] -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,var(--pool),transparent)]" />
      )}
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
