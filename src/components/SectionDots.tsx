import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'

export interface DotSection {
  id: string
  label: string
}

/**
 * Fixed dots on the right edge, one per page section: the dot of the section in
 * view is lit, hovering shows its name, a click scrolls to it. Pinned to the right
 * edge of the screen; desktop only.
 */
export default function SectionDots({ sections }: { sections: DotSection[] }) {
  const { t } = useI18n()
  const [active, setActive] = useState(sections[0]?.id)
  // rendered into <body> after mount: the page wrapper's transform would otherwise
  // make `fixed` scroll with the page
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e)
    // the section crossing the middle of the screen is the current one
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [sections])

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    // images and reveals above may still grow during the glide: land exactly once it stops
    let done = false
    const settle = () => {
      if (done) return
      done = true
      window.removeEventListener('scrollend', settle)
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    window.addEventListener('scrollend', settle)
    window.setTimeout(settle, 1200)
  }

  if (!mounted) return null
  return createPortal(
    <nav aria-label={t.home.sections} className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <ul className="flex flex-col items-end gap-3 rounded-l-2xl border border-r-0 border-line bg-surface/80 py-3 pl-2 pr-2.5 shadow-lg backdrop-blur">
        {sections.map((s) => {
          const on = s.id === active
          return (
            <li key={s.id} className="group relative flex items-center">
              <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-brand-solid px-3 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                {s.label}
              </span>
              <button
                type="button"
                onClick={() => go(s.id)}
                aria-label={s.label}
                aria-current={on ? 'true' : undefined}
                className="flex h-4 w-4 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    on ? 'h-3 w-3 bg-gradient-to-br from-brand-solid to-cs-orange' : 'h-2 w-2 bg-subtle/50 group-hover:bg-brand'
                  }`}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>,
    document.body,
  )
}
