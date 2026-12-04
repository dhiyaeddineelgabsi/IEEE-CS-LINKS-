import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

/**
 * Big left-aligned section heading with a hand-drawn underline,
 * an optional intro line and an optional "see all" link on the right.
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
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <Tag id={id} className="heading-xl relative w-fit pb-3 text-4xl text-fg sm:text-5xl lg:text-6xl">
          {children}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 12"
            preserveAspectRatio="none"
            className="absolute -bottom-0.5 left-0 h-3 w-[min(14rem,70%)] text-[var(--brand)]"
          >
            <path d="M2 8 C 40 2, 80 3, 120 6 S 180 9, 198 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </Tag>
        {action && (
          <Link
            to={action.to}
            className="group inline-flex items-center gap-2 pb-2 text-sm font-semibold text-muted transition-colors hover:text-brand"
          >
            {action.label}
            <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      {intro && <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">{intro}</p>}
    </div>
  )
}
