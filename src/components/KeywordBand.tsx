import { useEffect, useRef } from 'react'

const ROW_A = ['Workshops', 'Hackathons', 'Bootcamps', 'IEEEXtreme', 'TechX', 'CSTAM']
const ROW_B = ['AI', 'Cloud', 'DevOps', 'Web', 'Competitive Programming', 'Cybersecurity', 'Open source']

function Row({ words, outline }: { words: string[]; outline?: boolean }) {
  // Rendered twice so the loop is seamless.
  const items = [...words, ...words]
  return (
    <>
      {[0, 1].map((copy) => (
        <span key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
          {items.map((w, i) => (
            <span key={`${copy}-${i}`} className="flex items-center">
              <span
                className={`whitespace-nowrap px-5 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-6xl ${
                  outline ? 'text-transparent [-webkit-text-stroke:1.5px_var(--brand)]' : 'text-fg'
                }`}
              >
                {w}
              </span>
              <span aria-hidden="true" className={`h-3 w-3 shrink-0 rotate-45 ${outline ? 'bg-brand' : 'bg-cs-orange'}`} />
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

/**
 * Two full-bleed rows of keywords sliding in opposite directions. Scrolling speeds
 * them up and scrolling back up reverses them; still for reduced-motion users.
 */
export default function KeywordBand() {
  const a = useRef<HTMLDivElement>(null)
  const b = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0
    let dir = 1
    let boost = 0
    let lastY = window.scrollY
    let raf = 0
    let visible = false

    const onScroll = () => {
      const y = window.scrollY
      const dy = y - lastY
      lastY = y
      if (dy !== 0) dir = dy > 0 ? 1 : -1
      boost = Math.min(18, boost + Math.abs(dy) * 0.08)
    }

    const tick = () => {
      boost *= 0.92
      x += dir * (0.6 + boost)
      for (const [el, sign] of [[a.current, -1], [b.current, 1]] as const) {
        if (!el) continue
        const half = el.scrollWidth / 2
        const pos = ((((sign * x) % half) + half) % half) - half
        el.style.transform = `translate3d(${pos}px,0,0)`
      }
      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    if (a.current?.parentElement?.parentElement) io.observe(a.current.parentElement.parentElement)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div aria-hidden="true" className="relative mx-[calc(50%-55vw)] -rotate-1 border-y border-line bg-surface/80 py-5 backdrop-blur sm:py-7">
      <div className="overflow-hidden">
        <div ref={a} className="flex w-max will-change-transform">
          <Row words={ROW_A} />
        </div>
      </div>
      <div className="mt-3 overflow-hidden sm:mt-4">
        <div ref={b} className="flex w-max will-change-transform">
          <Row words={ROW_B} outline />
        </div>
      </div>
    </div>
  )
}
