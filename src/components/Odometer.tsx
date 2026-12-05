import type { CSSProperties } from 'react'

/** One cell per digit: 0-9 twice, so each digit spins a full turn before landing. */
const CELLS = Array.from({ length: 20 }, (_, i) => i % 10)

/**
 * A number whose digits roll into place like an odometer once `run` turns on
 * (the rightmost digits spin longest), then its suffix pops in. Screen readers
 * get the plain value; with reduced motion the digits simply land.
 */
export default function Odometer({
  value,
  suffix = '',
  run,
  delay = 0,
}: {
  value: number
  suffix?: string
  run: boolean
  delay?: number
}) {
  const digits = String(value).split('').map(Number)
  const last = 1000 + (digits.length - 1) * 260

  return (
    <span className="inline-flex items-baseline">
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true" className="inline-flex">
        {digits.map((d, k) => (
          <span key={k} className="inline-block h-[1.15em] overflow-hidden leading-[1.15em]">
            <span
              className="flex flex-col transition-transform ease-[cubic-bezier(0.2,0.75,0.25,1)] motion-reduce:transition-none"
              style={
                {
                  transform: `translateY(${run ? -(10 + d) * 1.15 : 0}em)`,
                  transitionDuration: `${1000 + k * 260}ms`,
                  transitionDelay: `${delay}ms`,
                } as CSSProperties
              }
            >
              {CELLS.map((n, i) => (
                <span key={i} className="h-[1.15em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        ))}
        {suffix && (
          <span
            className="inline-block text-cs-orange transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
            style={{
              opacity: run ? 1 : 0,
              transform: run ? 'none' : 'scale(0.3)',
              transitionDelay: `${delay + last - 150}ms`,
            }}
          >
            {suffix}
          </span>
        )}
      </span>
    </span>
  )
}
