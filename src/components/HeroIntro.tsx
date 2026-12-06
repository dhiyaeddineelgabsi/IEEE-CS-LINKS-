import { useEffect, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { introPhotos } from '../data/intro'

const noop = () => () => {}
/** Where the intro mounts: straight on <body> (so no transformed ancestor traps the fixed cover), only when it should play. */
const introHost = () => (document.documentElement.classList.contains('intro') ? document.body : null)
/** When the letters turn orange and dive. */
const FILL_AT = 1050
const DURATION = 2200
const DIVE_AT = 1500 / DURATION

/** The "CS" is cut into a grid of frames (over the letters' measured extent), one photo per frame. */
const COLS = 6
const ROWS = 3
const GRID = { x: 214, y: 140, w: 592, h: 320 }
const GAP = 5
const frames = Array.from({ length: COLS * ROWS }, (_, i) => {
  const w = GRID.w / COLS
  const h = GRID.h / ROWS
  return {
    src: introPhotos[i % introPhotos.length],
    x: GRID.x + (i % COLS) * w + GAP / 2,
    y: GRID.y + Math.floor(i / COLS) * h + GAP / 2,
    w: w - GAP,
    h: h - GAP,
  }
})

/**
 * Launch intro (every full load of the home page): on a dark screen, giant "CS" letters are
 * cut into a grid of frames that all fill with the chapter's photos at once, flash solid orange, then turn into windows on
 * the home page and the camera dives through the "C" until the page fills the
 * screen.
 *
 * `index.html` adds `intro` to <html> before paint when the intro should play
 * (home page, no reduced motion); without that class
 * this markup stays hidden, so prerendered pages and repeat visits are unaffected.
 * Until it mounts, a plain dark cover from CSS (`html.intro body::after`) hides
 * the page.
 */
export default function HeroIntro() {
  const host = useSyncExternalStore(noop, introHost, () => null)
  const root = useRef<HTMLDivElement>(null)
  const holes = useRef<SVGGElement>(null) // letters cut out of the dark cover
  const filled = useRef<SVGGElement>(null) // the same letters, filled with photos then orange
  const tiles = useRef<SVGGElement>(null)
  const orange = useRef<SVGRectElement>(null)
  const text = useRef<SVGTextElement>(null)
  const cover = useRef<SVGRectElement>(null)

  useEffect(() => {
    const html = document.documentElement
    if (!host || !html.classList.contains('intro')) return
    html.classList.add('intro-live')
    let done = false
    let cancelled = false // effect cleaned up before the font/photos were ready
    const anims: Animation[] = []

    // Warm the cache so every frame is ready when it is shown
    const preload = introPhotos.map((src) => {
      const img = new Image()
      img.src = src
      return img.decode().catch(() => undefined)
    })

    const finish = () => {
      if (done) return
      done = true
      const el = root.current
      const end = () => html.classList.remove('intro', 'intro-live')
      if (!el) return end()
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'ease-out', fill: 'forwards' }).onfinish = end
    }

    const start = () => {
      if (cancelled) return
      const tx = text.current
      const groups = [holes.current, filled.current]
      if (!tx || groups.some((g) => !g)) return finish()

      // Every frame of the letters fills with its photo, in one quick burst, then slowly drifts
      tiles.current?.querySelectorAll('image').forEach((img, n) => {
        const delay = 60 + ((n * 7) % frames.length) * 14 // scattered order, all in within ~0.3 s
        anims.push(
          img.animate(
            [
              { opacity: 0, transform: 'scale(1.35)' },
              { opacity: 1, transform: 'scale(1)', offset: 0.25 },
              { opacity: 1, transform: 'scale(1.08)' },
            ],
            { duration: FILL_AT + 300 - delay, delay, easing: 'ease-out', fill: 'forwards' },
          ),
        )
      })

      // Then the letters flash orange
      if (orange.current) {
        anims.push(
          orange.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: FILL_AT, easing: 'ease-out', fill: 'forwards' }),
        )
      }

      // Then dive through the left stroke of the "C"
      let origin = '500px 300px'
      try {
        const r = tx.getExtentOfChar(0)
        origin = `${r.x + r.width * 0.25}px ${r.y + r.height * 0.5}px` // middle of the C's left stroke
      } catch {
        /* keep the default */
      }
      const zoom: Keyframe[] = [
        { transform: 'scale(0.9)', opacity: 0, offset: 0 },
        { transform: 'scale(1)', opacity: 1, offset: 0.12, easing: 'ease-out' },
        { transform: 'scale(1.06)', opacity: 1, offset: DIVE_AT, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' },
        { transform: 'scale(14)', opacity: 1, offset: 1 },
      ]
      // The holes stay shut while the photo letters fade in, so the page never peeks through them
      const holesZoom: Keyframe[] = zoom.map((k) => ({ ...k, opacity: k.offset === 0 ? 0 : 1 }))
      holesZoom.splice(1, 0, { transform: 'scale(1)', opacity: 0, offset: 0.119 })
      groups.forEach((g, n) => {
        g!.style.transformOrigin = origin
        anims.push(g!.animate(n === 0 ? holesZoom : zoom, { duration: DURATION, fill: 'forwards' }))
      })
      // The orange letters melt away as the dive starts, opening onto the page
      anims.push(
        filled.current!.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 250,
          delay: DURATION * DIVE_AT,
          easing: 'ease-in',
          fill: 'forwards',
          composite: 'replace',
        }),
      )
      // ...and the dark cover itself clears at the end of the dive (huge glyphs are not
      // reliably rasterised, so the page is revealed by fading rather than by scale alone)
      if (cover.current) {
        anims.push(
          cover.current.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: DURATION * 0.16,
            delay: DURATION * 0.84,
            easing: 'ease-in',
            fill: 'forwards',
          }),
        )
      }
      anims[anims.length - 1].onfinish = finish
    }

    const skip = () => {
      anims.forEach((a) => a.cancel())
      finish()
    }
    const fallback = window.setTimeout(finish, DURATION + 1500)
    // Wait for the display font (letter geometry; it is not requested until used) and, briefly, for the first photos
    const ready = Promise.race([Promise.all(preload.slice(0, 6)), new Promise((r) => setTimeout(r, 700))])
    const font = document.fonts.load('900 100px "Montserrat Variable"').catch(() => undefined)
    Promise.all([font, ready]).then(start, start)
    window.addEventListener('keydown', skip, { once: true })
    const el = root.current
    el?.addEventListener('click', skip, { once: true })

    return () => {
      cancelled = true
      window.clearTimeout(fallback)
      window.removeEventListener('keydown', skip)
      el?.removeEventListener('click', skip)
      anims.forEach((a) => a.cancel())
    }
  }, [host])

  if (!host) return null

  const letters = {
    // 488, not 500: text-anchor centres the advance, which includes the trailing -18 letter
    // spacing after the S; measured, the ink of "CS" sits 12 units right of 500 otherwise.
    x: 488,
    y: 300,
    textAnchor: 'middle',
    dominantBaseline: 'central',
    fontFamily: 'Montserrat Variable, Montserrat, system-ui, sans-serif',
    fontWeight: 900,
    fontSize: 440,
    letterSpacing: -18,
  } as const

  return createPortal(
    <div ref={root} aria-hidden="true" className="intro-cover fixed inset-0 z-[80] cursor-pointer">
      <svg className="absolute inset-0 h-full w-full" viewBox="150 0 700 600" preserveAspectRatio="xMidYMid meet">
        <defs>
          <mask id="intro-mask" maskUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
            <rect x="-20000" y="-20000" width="40000" height="40000" fill="white" />
            <g ref={holes} style={{ transformBox: 'view-box' }}>
              <text ref={text} {...letters} fill="black">
                CS
              </text>
            </g>
          </mask>
          <clipPath id="intro-clip">
            <text {...letters}>CS</text>
          </clipPath>
        </defs>
        {/* Dark cover with the letters cut out: once the photos fade, the page shows through */}
        <rect ref={cover} x="-20000" y="-20000" width="40000" height="40000" fill="#020d18" mask="url(#intro-mask)" />
        {/* The letters, cut into frames of photos, then orange */}
        <g ref={filled} style={{ transformBox: 'view-box' }}>
          <g clipPath="url(#intro-clip)">
            <rect x="120" y="40" width="760" height="520" fill="#020d18" />
            <g ref={tiles}>
              {frames.map((f) => (
                <image
                  key={`${f.x}-${f.y}`}
                  href={f.src}
                  x={f.x}
                  y={f.y}
                  width={f.w}
                  height={f.h}
                  preserveAspectRatio="xMidYMid slice"
                  style={{ opacity: 0, transformBox: 'fill-box', transformOrigin: 'center' }}
                />
              ))}
            </g>
            <rect ref={orange} x="120" y="40" width="760" height="520" fill="url(#intro-orange)" opacity="0" />
          </g>
          <linearGradient id="intro-orange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb83d" />
            <stop offset="0.5" stopColor="#faa41a" />
            <stop offset="1" stopColor="#f05a1a" />
          </linearGradient>
        </g>
      </svg>
      <p className="intro-caption absolute inset-x-0 bottom-[14%] pl-[calc(1.5rem+0.35em)] pr-6 text-center font-mono text-[11px] uppercase tracking-[0.35em] text-balance text-white/60">
        IEEE Computer Society · ENIT Student Chapter
      </p>
    </div>,
    host,
  )
}
