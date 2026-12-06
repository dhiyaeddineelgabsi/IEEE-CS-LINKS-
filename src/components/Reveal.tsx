import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = {
  children: ReactNode
  as?: ElementType
  /** Stagger delay in ms. */
  delay?: number
  className?: string
  id?: string
}

/** Fades/slides its content in the first time it scrolls into view. */
export default function Reveal({ children, as: Tag = 'div', delay = 0, className = '', id }: Props) {
  const { ref, seen } = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      id={id}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
      className={`reveal ${seen ? 'reveal-in' : ''} ${className}`}
    >
      {children}
    </Tag>
  )
}
