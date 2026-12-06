import type { ReactNode } from 'react'
import { CARD_W, FOCUS_SCALE, STAGE_H } from '../lib/eventsArc'
import GoldBeam from './GoldBeam'

/**
 * Wraps the carousel: a gold spotlight starts right under the centred card (as
 * wide as the card), dust drifting down through it, and lands in a glowing pool
 * on the event's detail spread, which the page renders just after this. No text
 * sits in the light. It flickers back on whenever another event is picked.
 */
export default function EventBeam({ pick, cue, children }: { pick: string; cue?: ReactNode; children: ReactNode }) {
  // Card centre is the stage centre; the enlarged card reaches 4/3 × scale / 2 of its width below it.
  const top = `calc(${STAGE_H} / 2 + ${CARD_W} * ${(4 / 3) * FOCUS_SCALE * 0.5} - 8px)`
  const width = `calc(${CARD_W} * ${FOCUS_SCALE} - 12px)`

  return (
    <div className="relative">
      <div key={pick} className="beam-flicker pointer-events-none absolute inset-x-0 -bottom-6" style={{ top }}>
        <GoldBeam topWidth={width} className="absolute inset-0" />
      </div>

      <div className="relative z-10">{children}</div>
      {/* room for the light to open up before the spread (with an optional cue in the light, e.g. a scroll arrow) */}
      <div className="relative z-10 flex h-[clamp(5rem,10vw,8rem)] items-center justify-center">{cue}</div>
    </div>
  )
}
