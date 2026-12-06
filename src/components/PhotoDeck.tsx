import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useI18n } from '../i18n'

export type DeckPhoto = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  /** object-position, to keep faces in frame */
  focus?: string
}

const AUTO = 4200
const FLY = 380

/** Where a framed photo sits for its depth in the pile (0 = front), at rest and fanned out on hover. */
const rest = ['translate(0,0) rotate(-2deg)', 'translate(5%,-7%) rotate(4deg) scale(0.94)', 'translate(-5%,-12%) rotate(-7deg) scale(0.88)']
const fanned = ['translate(-2%,2%) rotate(-3deg)', 'translate(11%,-9%) rotate(8deg) scale(0.94)', 'translate(-11%,-14%) rotate(-12deg) scale(0.88)']
// Leaves to the left, away from the text column beside the deck
const flyOut = 'translate(-80%,8%) rotate(-18deg)'

/**
 * A small pile of framed prints that shuffles itself: every few seconds the
 * front photo flies off to the left (away from the text) and tucks in at the back. Hovering fans the
 * pile out and pauses it; clicking it or a dot moves on. It only plays while on
 * screen, and not at all with reduced motion.
 */
export default function PhotoDeck({ photos, children }: { photos: DeckPhoto[]; children?: ReactNode }) {
  const { t } = useI18n()
  const n = photos.length
  const [front, setFront] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const busy = useRef(false)

  const go = (to: number) => {
    if (busy.current || to === front) return
    busy.current = true
    setLeaving(front)
    window.setTimeout(() => {
      setFront(to)
      setLeaving(null)
      busy.current = false
    }, FLY)
  }
  const next = () => go((front + 1) % n)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || hover || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(next, AUTO)
    return () => window.clearTimeout(id)
  })

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={root}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        className="relative aspect-[5/4] w-full max-w-xl"
      >
        {photos.map((p, i) => {
          const depth = (i - front + n) % n
          const out = leaving === i
          const style: CSSProperties = {
            transform: out ? flyOut : (hover ? fanned : rest)[Math.min(depth, 2)],
            zIndex: out ? 40 : 30 - depth * 10,
          }
          return (
            <figure
              key={p.src}
              aria-hidden={depth !== 0}
              style={style}
              className="frame absolute inset-x-[5%] top-[14%] m-0 p-1.5 transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            >
              <img
                src={p.src}
                alt={depth === 0 ? p.alt : ''}
                width={p.width}
                height={p.height}
                loading="lazy"
                className="aspect-[3/2] w-full rounded-xl object-cover"
                style={{ objectPosition: p.focus ?? 'center' }}
              />
            </figure>
          )
        })}
        <button
          type="button"
          data-sound="swipe" onClick={next}
          aria-label={t.home.deckNext}
          className="absolute inset-x-[5%] top-[14%] z-50 aspect-[3/2] cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cs-orange"
        />
        {children}
      </div>

      <p aria-live="polite" className="min-h-[1.25rem] text-center text-xs font-medium text-subtle">
        {photos[front].caption}
      </p>
      <div className="flex items-center gap-2">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            data-sound="swipe" onClick={() => go(i)}
            aria-label={t.home.deckPhoto.replace('{n}', String(i + 1)).replace('{total}', String(n))}
            aria-current={i === front}
            className={`relative after:absolute after:-inset-x-1 after:-inset-y-4 h-2 rounded-full transition-all duration-300 ${i === front ? 'w-6 bg-cs-orange' : 'w-2 bg-line hover:bg-subtle'}`}
          />
        ))}
      </div>
    </div>
  )
}
