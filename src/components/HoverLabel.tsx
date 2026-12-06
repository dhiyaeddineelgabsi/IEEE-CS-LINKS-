import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * A small pill ("Click to open") that follows the mouse while it is over the
 * parent element. Put it anywhere inside the element to label: it listens on
 * its parent and draws itself in a portal on <body>, so 3D transforms and
 * overflow-hidden ancestors don't move or clip it. Mouse only (no touch), and
 * nothing is rendered on the server.
 */
export default function HoverLabel({ label, disabled = false }: { label: string; disabled?: boolean }) {
  const anchor = useRef<HTMLSpanElement>(null)
  const [at, setAt] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const host = anchor.current?.parentElement
    if (!host || disabled) return
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setAt({ x: e.clientX, y: e.clientY })
    }
    const leave = () => setAt(null)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    host.addEventListener('pointerdown', leave)
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      host.removeEventListener('pointerdown', leave)
      setAt(null)
    }
  }, [disabled])

  return (
    <span ref={anchor} hidden>
      {at &&
        !disabled &&
        createPortal(
          <span
            aria-hidden="true"
            className="pointer-events-none fixed z-[100] whitespace-nowrap rounded-full bg-cs-orange px-3 py-1 font-display text-xs font-bold text-slate-900 shadow-lg"
            style={{ left: at.x + 16, top: at.y + 18 }}
          >
            {label}
          </span>,
          document.body,
        )}
    </span>
  )
}
