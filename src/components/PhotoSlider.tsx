import { useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import type { AchievementPhoto } from '../data/achievements'
import { useI18n } from '../i18n'

/**
 * One photo at a time with back/forward arrows (and swipe, via scroll-snap).
 * Each photo is shown whole (`object-contain`) over a blurred copy of itself,
 * so a portrait certificate and a wide stage shot fit the same frame.
 */
export default function PhotoSlider({ photos, className = 'aspect-[3/2]' }: { photos: AchievementPhoto[]; className?: string }) {
  const { t, lang } = useI18n()
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const last = photos.length - 1

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const next = Math.max(0, Math.min(last, i))
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
    setIndex(next)
  }

  const onScroll = () => {
    const el = track.current
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }

  const arrow =
    'absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-white disabled:pointer-events-none disabled:opacity-0'

  return (
    <div className={`relative overflow-hidden bg-[#05070c] ${className}`}>
      <ul
        ref={track}
        onScroll={onScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <li key={p.src} className="relative h-full w-full shrink-0 snap-center" aria-hidden={i !== index}>
            <img src={p.src} alt="" aria-hidden="true" loading="lazy" width={p.width} height={p.height} className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
            <img src={p.src} alt={p.alt[lang]} loading={i === 0 ? undefined : 'lazy'} width={p.width} height={p.height} className="relative h-full w-full object-contain" />
          </li>
        ))}
      </ul>

      {photos.length > 1 && (
        <>
          <button type="button" data-sound="swipe" onClick={() => go(index - 1)} disabled={index === 0} aria-label={t.achievements.prevPhoto} className={`${arrow} left-3`}>
            <FaChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
          <button type="button" data-sound="swipe" onClick={() => go(index + 1)} disabled={index === last} aria-label={t.achievements.nextPhoto} className={`${arrow} right-3`}>
            <FaChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                data-sound="swipe" onClick={() => go(i)}
                aria-label={`${i + 1} / ${photos.length}`}
                aria-current={i === index}
                className={`relative after:absolute after:-inset-x-1 after:-inset-y-4 h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
