import { useEffect, useRef } from 'react'

const SEEN = 'intro-seen'

/**
 * Launch intro (once per visit): a dark screen where the hero video plays *inside*
 * giant "IEEE CS" letters, then the camera dives through the "I" until the video
 * fills the screen.
 *
 * `index.html` adds `intro` to <html> before paint when the intro should play
 * (home page, first visit of the session, no reduced motion); without that class
 * this markup stays hidden, so prerendered pages and repeat visits are unaffected.
 */
export default function HeroIntro() {
  const root = useRef<HTMLDivElement>(null)
  const letters = useRef<SVGGElement>(null)
  const text = useRef<SVGTextElement>(null)

  useEffect(() => {
    const html = document.documentElement
    if (!html.classList.contains('intro')) return
    let done = false
    let anim: Animation | undefined

    const finish = () => {
      if (done) return
      done = true
      try {
        sessionStorage.setItem(SEEN, '1')
      } catch {
        /* storage unavailable */
      }
      const el = root.current
      if (!el) return html.classList.remove('intro')
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease-out', fill: 'forwards' }).onfinish = () =>
        html.classList.remove('intro')
    }

    const start = () => {
      const g = letters.current
      const tx = text.current
      if (!g || !tx) return finish()
      // Zoom into the middle of the first "I" so its stroke swallows the whole screen.
      let origin = '500px 300px'
      try {
        const r = tx.getExtentOfChar(0)
        origin = `${r.x + r.width / 2}px ${r.y + r.height * 0.55}px`
      } catch {
        /* keep the default */
      }
      g.style.transformOrigin = origin
      anim = g.animate(
        [
          { transform: 'scale(0.9)', opacity: 0, offset: 0 },
          { transform: 'scale(1)', opacity: 1, offset: 0.22, easing: 'ease-out' },
          { transform: 'scale(1.07)', opacity: 1, offset: 0.62, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' },
          { transform: 'scale(80)', opacity: 1, offset: 1 },
        ],
        { duration: 2700, fill: 'forwards' },
      )
      anim.onfinish = finish
    }

    const skip = () => {
      anim?.cancel()
      finish()
    }
    const fallback = window.setTimeout(finish, 4500)
    // Wait for the display font so the letter geometry is right.
    document.fonts.ready.then(start, start)
    window.addEventListener('keydown', skip, { once: true })
    const el = root.current
    el?.addEventListener('click', skip, { once: true })

    return () => {
      window.clearTimeout(fallback)
      window.removeEventListener('keydown', skip)
      el?.removeEventListener('click', skip)
      anim?.cancel()
    }
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="intro-cover fixed inset-0 z-[80] cursor-pointer">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
        <defs>
          <mask id="intro-mask" maskUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
            <rect x="-20000" y="-20000" width="40000" height="40000" fill="white" />
            <g ref={letters} style={{ transformBox: 'view-box' }}>
              <text
                ref={text}
                x="500"
                y="300"
                textAnchor="middle"
                dominantBaseline="central"
                fill="black"
                fontFamily="Montserrat Variable, Montserrat, system-ui, sans-serif"
                fontWeight={900}
                fontSize={215}
                letterSpacing={-10}
              >
                IEEE CS
              </text>
            </g>
          </mask>
        </defs>
        <rect x="-20000" y="-20000" width="40000" height="40000" fill="#020d18" mask="url(#intro-mask)" />
      </svg>
      <p className="intro-caption absolute inset-x-0 bottom-[16%] text-center font-mono text-[11px] uppercase tracking-[0.35em] text-white/60">
        ENIT Student Chapter · Tunis
      </p>
    </div>
  )
}
