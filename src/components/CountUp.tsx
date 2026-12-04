import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'

export default function CountUp({
  to,
  suffix = '',
  duration = 1200,
}: {
  to: number
  suffix?: string
  duration?: number
}) {
  const { ref, seen } = useInView<HTMLSpanElement>()
  const [value, setValue] = useState(0)

  const reduceMotion =
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!seen || reduceMotion) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, reduceMotion, to, duration])

  return (
    <span ref={ref}>
      {reduceMotion ? to : value}
      {suffix}
    </span>
  )
}
