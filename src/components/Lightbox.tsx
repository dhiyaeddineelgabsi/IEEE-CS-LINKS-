import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa'
import { useI18n } from '../i18n'
import { play } from '../lib/sound'

type Props = { images: string[]; label: string }

/** Thumbnail grid + fullscreen viewer (Esc, arrows, swipe, focus return). */
export default function Lightbox({ images, label }: Props) {
  const { t } = useI18n()
  const [current, setCurrent] = useState<number | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  const close = useCallback(() => {
    setCurrent(null)
    opener.current?.focus()
  }, [])
  const step = useCallback(
    (d: number) => setCurrent((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (current === null) return
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        play('close')
        close()
      }
      else if (e.key === 'ArrowRight') {
        play('swipe')
        step(1)
      } else if (e.key === 'ArrowLeft') {
        play('swipe')
        step(-1)
      }
      else if (e.key === 'Tab') {
        e.preventDefault()
        closeBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [current, close, step])

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {images.map((src, i) => (
          <li key={src} className="overflow-hidden rounded-2xl border border-line bg-surface-2">
            <button
              type="button"
              aria-label={`${label} — ${i + 1} / ${images.length}`}
              data-sound="open" onClick={(e) => {
                opener.current = e.currentTarget
                setCurrent(i)
              }}
              className="group block w-full cursor-zoom-in"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                width={1600}
                height={900}
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {current !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="lightbox-in fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-8"
            onClick={close}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              touchX.current = null
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
            }}
          >
            <img
              key={current}
              src={images[current]}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="lightbox-img max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            />
            <button
              ref={closeBtn}
              type="button"
              aria-label={t.nav.closeMenu}
              data-sound="close" onClick={(e) => {
                e.stopPropagation()
                close()
              }}
              className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30"
            >
              <FaTimes aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="←"
                  data-sound="swipe" onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 sm:left-5"
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="→"
                  data-sound="swipe" onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 sm:right-5"
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
                <p
                  aria-live="polite"
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs text-white"
                >
                  {current + 1} / {images.length}
                </p>
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
