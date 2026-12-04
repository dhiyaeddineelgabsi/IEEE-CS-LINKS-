import type { ReactNode } from 'react'

/** Jagged "torn paper" edge, generated once (deterministic so SSR and client match). */
const EDGE = (() => {
  const pts: string[] = ['0,24']
  let seed = 7
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  for (let x = 0; x <= 1200; x += 14 + Math.round(rnd() * 16)) pts.push(`${x},${Math.round(6 + rnd() * 14)}`)
  pts.push('1200,10', '1200,24')
  return pts.join(' ')
})()

function Edge({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 h-4 w-full sm:h-6 ${flip ? 'top-full rotate-180' : 'bottom-full'}`}
    >
      <polygon points={EDGE} fill="var(--paper)" />
    </svg>
  )
}

/**
 * Full-bleed cream section with torn edges (breaks out of the page container).
 * Inside, the semantic tokens switch to light values via `.paper`.
 */
export default function Paper({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`paper relative mx-[calc(50%-50vw)] my-6 bg-[var(--paper)] ${className}`}>
      <Edge />
      <div className="mx-auto w-full max-w-xl px-5 py-14 sm:py-20 lg:max-w-5xl">{children}</div>
      <Edge flip />
    </div>
  )
}
