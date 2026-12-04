import type { TeamMember } from '../data/team'
import { useI18n } from '../i18n'

type Props = { members: TeamMember[]; mandate: number; onOpen: (m: TeamMember) => void }

/** Face crop of a member photo (portraits are half-body, face near the top). */
function Face({ m, className = '' }: { m: TeamMember; className?: string }) {
  return (
    <span className={`block overflow-hidden rounded-full border-4 border-surface bg-surface-2 shadow-lg ring-2 ring-brand/30 ${className}`}>
      <img
        src={m.photo}
        alt=""
        width={320}
        height={320}
        className="h-full w-full scale-[1.9] object-cover object-[50%_18%] [transform-origin:50%_22%]"
      />
    </span>
  )
}

function Label({ m, align = 'center' }: { m: TeamMember; align?: 'center' | 'left' | 'right' }) {
  const { lang } = useI18n()
  return (
    <span className={`block ${align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'}`}>
      <span className="block font-display text-sm font-extrabold uppercase tracking-wide text-brand lg:text-base">{m.name.split(' ')[0]}</span>
      <span className="block max-w-[9rem] text-[11px] leading-tight text-muted">{m.role[lang]}</span>
    </span>
  )
}

function Arrow({ dir }: { dir: 'down' | 'up' | 'left' | 'right' }) {
  const rot = { down: '', up: 'rotate-180', left: 'rotate-90', right: '-rotate-90' }[dir]
  return (
    <svg aria-hidden="true" viewBox="0 0 20 30" className={`h-6 w-4 shrink-0 text-subtle ${rot}`}>
      <path d="M10 2 C 6 10, 14 18, 10 27 M5 21 L10 28 L15 21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function TableTop({ title, mandate, vertical = false }: { title: string; mandate: number; vertical?: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-[999px] bg-gradient-to-br from-[#00497a] via-brand-solid to-[#002a45] shadow-[0_20px_50px_rgba(0,40,70,0.35),inset_0_2px_0_rgba(255,255,255,0.15)]">
      <span aria-hidden="true" className="absolute inset-2.5 rounded-[999px] border border-white/15" />
      <p className={`text-center font-display font-extrabold uppercase tracking-tight text-white ${vertical ? '[writing-mode:vertical-rl] rotate-180' : ''}`}>
        <span className={`block ${vertical ? 'text-3xl' : 'text-5xl lg:text-7xl'}`}>{title}</span>
        <span className="mt-1 block font-mono text-[10px] tracking-[0.3em] text-cs-orange sm:text-xs">IEEE CS ENIT · {mandate}</span>
      </p>
    </div>
  )
}

/**
 * "Around the table": the board seated around an IEEE CS table seen from above,
 * each seat labelled with a name, a role and a little arrow. Horizontal on
 * desktop, vertical (seats on both sides) on phones. Seats open the profile.
 */
export default function RoundTable({ members, mandate, onOpen }: Props) {
  const { t } = useI18n()
  const top = Math.ceil(members.length / 2)
  const seats = members.map((m, i) => {
    const onTop = i < top
    const count = onTop ? top : members.length - top
    const k = onTop ? i : i - top
    return { m, onTop, x: 24 + ((k + 0.5) / count) * 52, tilt: (k % 2 === 0 ? -1 : 1) * (4 + (k % 3) * 2) }
  })
  const seatBtn = (m: TeamMember) => ({
    type: 'button' as const,
    onClick: () => onOpen(m),
    'aria-haspopup': 'dialog' as const,
    'aria-label': `${t.team.open} ${m.name}`,
  })

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-line bg-surface-2 shadow-inner">
      <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* Desktop / tablet: horizontal table */}
      <div className="relative hidden aspect-[16/9] md:block">
        <div className="absolute left-[16%] top-[35%] h-[30%] w-[68%]">
          <TableTop title={t.team.tableTitle} mandate={mandate} />
        </div>
        <ul>
          {seats.map(({ m, onTop, x, tilt }, i) => (
            <li
              key={m.name}
              className="seat-in absolute -translate-x-1/2"
              style={{ left: `${x}%`, ...(onTop ? { bottom: '63%' } : { top: '63%' }), animationDelay: `${200 + i * 110}ms` }}
            >
              <button {...seatBtn(m)} className={`group flex items-center ${onTop ? 'flex-col' : 'flex-col-reverse'}`}>
                <Label m={m} />
                <Arrow dir={onTop ? 'down' : 'up'} />
                <span className="block transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110" style={{ rotate: `${tilt}deg` }}>
                  <Face m={m} className="h-20 w-20 lg:h-28 lg:w-28" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Phones: vertical table, seats on both sides */}
      <div className="relative grid grid-cols-[1fr_5.5rem_1fr] gap-x-2 px-3 py-8 md:hidden">
        <ul className="flex flex-col justify-around gap-6">
          {members.filter((_, i) => i % 2 === 0).map((m) => (
            <li key={m.name} className="seat-in">
              <button {...seatBtn(m)} className="flex w-full items-center justify-end gap-1">
                <Label m={m} align="right" />
                <Arrow dir="right" />
                <Face m={m} className="h-16 w-16 shrink-0" />
              </button>
            </li>
          ))}
        </ul>
        <div className="min-h-[26rem]">
          <TableTop title={t.team.tableTitle} mandate={mandate} vertical />
        </div>
        <ul className="flex flex-col justify-around gap-6 pt-12">
          {members.filter((_, i) => i % 2 === 1).map((m) => (
            <li key={m.name} className="seat-in">
              <button {...seatBtn(m)} className="flex w-full items-center gap-1">
                <Face m={m} className="h-16 w-16 shrink-0" />
                <Arrow dir="left" />
                <Label m={m} align="left" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
