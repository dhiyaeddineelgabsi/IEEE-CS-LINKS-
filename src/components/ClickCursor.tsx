import { FaMousePointer } from 'react-icons/fa'

/**
 * A "click me" cue: a cursor that glides onto its spot and clicks, with a ring
 * rippling out, in a loop (`.click-hint` / `.click-ripple` in index.css; still
 * under reduced motion). Its tip is the element's top-left corner, so position
 * the wrapper where the click should land. Decorative and never clickable.
 */
export default function ClickCursor({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <span className="click-ripple absolute -left-5 -top-5 h-10 w-10 rounded-full border-[3px] border-cs-orange shadow-[0_0_14px_rgba(250,164,26,0.8)]" />
      <span className="click-hint block">
        <FaMousePointer className="h-7 w-7 text-white [filter:drop-shadow(0_0_1px_#000)_drop-shadow(0_0_1px_#000)_drop-shadow(0_4px_6px_rgba(0,0,0,0.6))]" />
      </span>
    </span>
  )
}
