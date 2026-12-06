import { useEffect, useRef } from 'react'

type Star = { x: number; y: number; r: number; depth: number; phase: number }

/**
 * Deep-space background for the dark theme: slowly twinkling stars with a light
 * scroll parallax. Decorative only; stops when the tab is hidden, in light mode,
 * and draws a single still frame for reduced-motion users.
 */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const html = document.documentElement
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars: Star[] = []
    let w = 0
    let h = 0
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(220, (w * h) / 7000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.25,
        depth: Math.random(),
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (time: number) => {
      const t = time / 1000
      const scroll = window.scrollY
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const y = (((s.y - scroll * (0.02 + s.depth * 0.08)) % h) + h) % h
        const alpha = 0.25 + 0.55 * s.depth * (still ? 1 : 0.6 + 0.4 * Math.sin(t * (0.6 + s.depth) + s.phase))
        ctx.fillStyle = s.depth > 0.92 ? `rgba(255, 214, 160, ${alpha})` : `rgba(210, 228, 255, ${alpha})`
        ctx.beginPath()
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time: number) => {
      draw(time)
      raf = requestAnimationFrame(loop)
    }

    const sync = () => {
      cancelAnimationFrame(raf)
      if (!html.classList.contains('dark') || document.hidden) return
      if (still) draw(0)
      else raf = requestAnimationFrame(loop)
    }

    const onScroll = () => still && html.classList.contains('dark') && draw(0)

    resize()
    sync()
    const themeObserver = new MutationObserver(sync)
    themeObserver.observe(html, { attributes: true, attributeFilter: ['class'] })
    const onResize = () => {
      resize()
      sync()
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', sync)

    return () => {
      cancelAnimationFrame(raf)
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 hidden h-full w-full dark:block" />
}
