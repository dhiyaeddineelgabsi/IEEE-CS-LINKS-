import type { CSSProperties, ReactNode } from 'react'
import { CARD_W, FOCUS_SCALE, STAGE_H } from '../lib/eventsArc'

/**
 * Wraps the carousel: a beam of warm light starts right under the centred card
 * (as wide as the card) and widens down onto the event's detail spread, which
 * the page renders just after this. No text sits in the light. The beam
 * flickers back on whenever another event is picked (`pick` changes).
 */
export default function EventBeam({ pick, children }: { pick: string; children: ReactNode }) {
  // Card centre is the stage centre; the enlarged card reaches 4/3 × scale / 2 of its width below it.
  const top = `calc(${STAGE_H} / 2 + ${CARD_W} * ${(4 / 3) * FOCUS_SCALE * 0.5} - 6px)`
  const width = `calc(${CARD_W} * ${FOCUS_SCALE} - 10px)`

  return (
    <div className="relative">
      <div
        key={pick}
        aria-hidden="true"
        className="beam-flicker pointer-events-none absolute inset-x-0 -bottom-28"
        style={{ top, '--tw': width } as CSSProperties}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#fff6dc_0%,#ffd36b_35%,rgba(255,196,80,0.85)_70%,rgba(255,196,80,0)_100%)] blur-[1.5px] [clip-path:polygon(calc(50%-var(--tw)/2)_0,calc(50%+var(--tw)/2)_0,100%_100%,0_100%)]">
          <div className="absolute inset-0 opacity-15 mix-blend-multiply [background-image:radial-gradient(rgba(90,40,10,0.5)_0.6px,transparent_0.8px)] [background-size:5px_5px]" />
        </div>
        {/* hot spot where the light leaves the card */}
        <div className="absolute left-1/2 top-0 h-10 w-[calc(var(--tw)*1.3)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[#fff6dc] opacity-90 blur-xl shadow-[0_0_60px_20px_rgba(255,211,107,0.6)]" />
      </div>

      <div className="relative z-10">{children}</div>
      {/* room for the light to open up before the spread */}
      <div aria-hidden="true" className="h-[clamp(4rem,9vw,7rem)]" />
    </div>
  )
}
