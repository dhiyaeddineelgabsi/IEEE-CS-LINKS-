import { forwardRef, useRef, type PointerEvent } from 'react'
import { badgeId, type TeamMember } from '../data/team'
import { useI18n } from '../i18n'

const canTilt = () =>
  matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches

/** Front face of the chapter badge, shared by the grid card and the profile dialog. */
export function BadgeFace({ member, mandate, large = false }: { member: TeamMember; mandate: number; large?: boolean }) {
  const { lang, t } = useI18n()
  return (
    <span className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-lg">
      {/* Lanyard slot */}
      <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/25 ring-1 ring-white/30" />
      <span className="relative flex items-center justify-between bg-gradient-to-r from-[#002a45] via-brand-solid to-[#00497a] px-4 pb-3 pt-6 text-white">
        <img src="/cs-logo-white.png" alt="" width={820} height={307} className="h-5 w-auto" />
        <span className="font-mono text-[10px] tracking-[0.18em] text-white/80">{mandate}</span>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-cs-orange" />
      </span>
      <span className={`flex flex-1 flex-col items-center px-4 pt-5 text-center ${large ? 'pb-5' : 'pb-4'}`}>
        <img
          src={member.photo}
          alt=""
          loading="lazy"
          width={320}
          height={320}
          className={`aspect-square rounded-2xl object-cover object-top ring-2 ring-brand/30 ${large ? 'w-40' : 'w-28 sm:w-32'}`}
        />
        <span className={`mt-4 font-display font-extrabold leading-tight text-fg ${large ? 'text-xl' : 'text-base'}`}>
          {member.name}
        </span>
        <span className="mt-1 rounded-full bg-cs-orange/15 px-2.5 py-0.5 text-xs font-bold text-warn">{member.role[lang]}</span>
      </span>
      <span className="flex items-center justify-between gap-2 border-t border-dashed border-line px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-wider text-subtle">ID {badgeId(member.name, mandate)}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
          <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          {t.team.active}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="h-5 w-full opacity-60 [background:repeating-linear-gradient(90deg,var(--fg)_0_2px,transparent_2px_4px,var(--fg)_4px_5px,transparent_5px_8px)] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
    </span>
  )
}

/** Grid card: a badge that tilts toward the pointer, with a light sweep; opens the profile on click. */
const MemberBadge = forwardRef<HTMLButtonElement, { member: TeamMember; mandate: number; onOpen: () => void }>(
  function MemberBadge({ member, mandate, onOpen }, ref) {
    const { t } = useI18n()
    const inner = useRef<HTMLSpanElement>(null)

    const onMove = (e: PointerEvent<HTMLButtonElement>) => {
      const el = inner.current
      if (!el || !canTilt()) return
      const r = e.currentTarget.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-6px)`
      el.style.setProperty('--shine-x', `${(x + 0.5) * 100}%`)
    }
    const onLeave = () => {
      if (inner.current) inner.current.style.transform = ''
    }

    return (
      <button
        ref={ref}
        type="button"
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-haspopup="dialog"
        aria-label={`${t.team.open} ${member.name}`}
        className="group block w-full rounded-2xl text-left focus-visible:outline-offset-4"
      >
        <span ref={inner} className="relative block transition-transform duration-200 ease-out will-change-transform">
          <BadgeFace member={member} mandate={mandate} />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(circle_at_var(--shine-x,50%)_0%,rgba(255,255,255,0.35),transparent_55%)]"
          />
          <span className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 translate-y-2 rounded-full bg-brand-solid px-3 py-1 text-[11px] font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            {t.team.view}
          </span>
        </span>
      </button>
    )
  },
)

export default MemberBadge
