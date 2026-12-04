import type { ReactNode } from 'react'
import type { TeamMember } from '../data/team'
import { ArrowDoodle, FlowerDoodle, StarDoodle, WavesDoodle } from './Doodles'

type Tile =
  | { kind: 'photo'; member: number; tint: string }
  | { kind: 'deco'; bg: string; node: ReactNode }
  | { kind: 'title' }

const tiles: Tile[] = [
  { kind: 'deco', bg: 'bg-brand-solid', node: <WavesDoodle className="h-full w-full text-white/25" /> },
  { kind: 'photo', member: 0, tint: 'bg-brand-solid' },
  { kind: 'deco', bg: 'bg-cs-orange', node: <FlowerDoodle className="h-3/5 w-3/5 text-white/90" /> },
  { kind: 'photo', member: 1, tint: 'bg-cs-orange' },
  { kind: 'photo', member: 2, tint: 'bg-[#00497a]' },
  { kind: 'title' },
  { kind: 'photo', member: 3, tint: 'bg-[#9a5b06]' },
  { kind: 'deco', bg: 'bg-surface-2', node: <ArrowDoodle className="h-1/2 w-3/4 text-cs-orange" /> },
  { kind: 'photo', member: 4, tint: 'bg-[#002a45]' },
  { kind: 'deco', bg: 'bg-[#00497a]', node: <StarDoodle className="h-3/5 w-3/5 text-cs-orange" /> },
  { kind: 'photo', member: 5, tint: 'bg-brand-solid' },
]

/**
 * "Meet the team" mosaic: duotone member photos (full colour on hover),
 * colour blocks with doodles and the title in the middle. Clicking a photo opens the profile.
 */
export default function TeamCollage({
  members,
  title,
  accent,
  onOpen,
}: {
  members: TeamMember[]
  title: [string, string]
  accent: string
  onOpen: (m: TeamMember) => void
}) {
  return (
    <div className="mx-auto grid w-full max-w-4xl grid-cols-4 gap-1.5 overflow-hidden rounded-3xl border border-line bg-line p-1.5 shadow-xl sm:gap-2 sm:p-2">
      {tiles.map((tile, i) => {
        if (tile.kind === 'title') {
          return (
            <div
              key={i}
              className="relative col-span-2 flex aspect-[2/1] flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#002a45] via-brand-solid to-[#00497a] text-center text-white"
            >
              <StarDoodle className="absolute -right-3 -top-3 h-14 w-14 rotate-12 text-cs-orange/70 sm:h-20 sm:w-20" />
              <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">{title[0]}</span>
              <span className="relative font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-6xl">
                {title[1]}
                <span className="absolute -right-6 -top-3 -rotate-12 rounded-md bg-cs-orange px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-900 sm:-right-10 sm:text-sm">
                  {accent}
                </span>
              </span>
            </div>
          )
        }
        if (tile.kind === 'deco') {
          return (
            <div key={i} aria-hidden="true" className={`flex aspect-square items-center justify-center overflow-hidden rounded-xl ${tile.bg}`}>
              <span className="flex h-full w-full items-center justify-center transition-transform duration-700 hover:rotate-12 hover:scale-110">
                {tile.node}
              </span>
            </div>
          )
        }
        const m = members[tile.member]
        if (!m) return <div key={i} aria-hidden="true" className={`aspect-square rounded-xl ${tile.tint}`} />
        return (
          <button
            key={i}
            type="button"
            onClick={() => onOpen(m)}
            aria-label={m.name}
            className={`group relative aspect-square overflow-hidden rounded-xl ${tile.tint}`}
          >
            <img
              src={m.photo}
              alt=""
              loading="lazy"
              width={320}
              height={320}
              className="h-full w-full object-cover object-top grayscale mix-blend-multiply transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:mix-blend-normal"
            />
            <span className="absolute inset-x-1.5 bottom-1.5 translate-y-2 rounded-md bg-black/55 px-2 py-1 text-left text-[10px] font-bold text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-xs">
              {m.name.split(' ')[0]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
