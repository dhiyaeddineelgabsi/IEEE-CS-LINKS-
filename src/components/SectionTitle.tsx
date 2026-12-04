import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { useInView } from '../hooks/useInView'

/**
 * Left-aligned section heading: an IEEE blue → orange bar that grows when it
 * scrolls into view, an optional intro line and an optional "see all" link.
 */
export default function SectionTitle({
  id,
  as: Tag = 'h2',
  children,
  intro,
  action,
}: {
  id: string
  as?: 'h1' | 'h2'
  children: ReactNode
  intro?: ReactNode
  action?: { to: string; label: string }
}) {
  const { ref, seen } = useInView<HTMLDivElement>()

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="flex flex-col gap-2.5">
          <span
            aria-hidden="true"
            className={`h-1 rounded-full bg-gradient-to-r from-brand-solid to-cs-orange transition-[width] duration-700 ease-out ${seen ? 'w-14' : 'w-0'}`}
          />
          <Tag id={id} className="font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
            {children}
          </Tag>
        </div>
        {action && (
          <Link
            to={action.to}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-strong"
          >
            {action.label}
            <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      {intro && <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{intro}</p>}
    </div>
  )
}
