import type { TeamMember } from '../data/team'
import { useI18n } from '../i18n'

/**
 * "Around the table": a top view of the board seated around an IEEE CS table,
 * each seat labelled with a name, a role and a little arrow. Desktop only.
 */
export default function RoundTable({
  members,
  mandate,
  onOpen,
}: {
  members: TeamMember[]
  mandate: number
  onOpen: (m: TeamMember) => void
}) {
  const { t, lang } = useI18n()
  const top = Math.ceil(members.length / 2)
  const seats = members.map((m, i) => {
    const onTop = i < top
    const count = onTop ? top : members.length - top
    const k = onTop ? i : i - top
    const x = 26 + ((k + 0.5) / count) * 48 // spread along the table (26% → 74%)
    return { m, onTop, x, tilt: ((k % 2 === 0 ? -1 : 1) * (4 + (k % 3) * 2)).toFixed(0) }
  })

  return (
    <div className="relative mx-auto hidden aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-3xl border border-line bg-surface-2 shadow-inner md:block">
      <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* Table */}
      <div className="absolute left-[18%] top-[34%] flex h-[32%] w-[64%] items-center justify-center rounded-[999px] bg-gradient-to-br from-[#00497a] via-brand-solid to-[#002a45] shadow-[0_20px_50px_rgba(0,40,70,0.35),inset_0_2px_0_rgba(255,255,255,0.15)]">
        <span aria-hidden="true" className="absolute inset-3 rounded-[999px] border border-white/15" />
        <p className="text-center font-display font-extrabold uppercase tracking-tight text-white">
          <span className="block text-4xl lg:text-6xl">{t.team.tableTitle}</span>
          <span className="mt-1 block font-mono text-xs tracking-[0.3em] text-cs-orange">IEEE CS ENIT · {mandate}</span>
        </p>
      </div>

      <ul>
        {seats.map(({ m, onTop, x, tilt }) => (
          <li
            key={m.name}
            className="absolute flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${x}%`, ...(onTop ? { bottom: '64%' } : { top: '64%' }), flexDirection: onTop ? 'column' : 'column-reverse' }}
          >
            <button
              type="button"
              onClick={() => onOpen(m)}
              aria-haspopup="dialog"
              aria-label={`${t.team.open} ${m.name}`}
              className="group flex flex-col items-center"
              style={{ flexDirection: onTop ? 'column' : 'column-reverse' }}
            >
              <span className="text-center">
                <span className="block font-display text-sm font-extrabold uppercase tracking-wide text-brand lg:text-base">
                  {m.name.split(' ')[0]}
                </span>
                <span className="block max-w-[9rem] text-[11px] leading-tight text-muted">{m.role[lang]}</span>
              </span>
              <svg aria-hidden="true" viewBox="0 0 20 30" className={`my-1 h-6 w-4 text-subtle ${onTop ? '' : 'rotate-180'}`}>
                <path d="M10 2 C 6 10, 14 18, 10 27 M5 21 L10 28 L15 21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span
                className="block h-20 w-20 overflow-hidden rounded-full border-4 border-surface shadow-lg ring-2 ring-brand/30 transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 lg:h-24 lg:w-24"
                style={{ rotate: `${tilt}deg` }}
              >
                <img src={m.photo} alt="" loading="lazy" width={320} height={320} className="h-full w-full object-cover object-top" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
