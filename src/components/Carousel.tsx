import { Children, useEffect, useRef, useState, type ReactNode } from 'react'

/** Swipeable snap carousel on mobile (with dots); plain grid from `sm` up. */
export default function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const items = Children.toArray(children)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null
      if (!first) return
      const step = first.offsetWidth + 16
      setIndex(Math.min(items.length - 1, Math.round(el.scrollLeft / step)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [items.length])

  const goTo = (i: number) => {
    const el = ref.current
    const child = el?.children[i] as HTMLElement | undefined
    if (!el || !child) return
    el.scrollTo({
      left: child.offsetLeft - el.offsetLeft - (el.clientWidth - child.offsetWidth) / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <div>
      <ul
        ref={ref}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <li key={i} className="h-full w-[82%] shrink-0 snap-center sm:w-auto">
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-center gap-2 sm:hidden" role="group" aria-label={label}>
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1} / ${items.length}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className={`relative after:absolute after:-inset-x-1 after:-inset-y-4 h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-brand' : 'w-2 bg-line'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
