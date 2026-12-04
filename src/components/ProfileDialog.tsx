import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FaGithub, FaLinkedinIn, FaSyncAlt, FaTimes } from 'react-icons/fa'
import { badgeId, type TeamMember } from '../data/team'
import { useI18n } from '../i18n'
import { BadgeFace } from './MemberBadge'

/** Deterministic QR-looking pattern (decorative) derived from the badge ID. */
function FauxCode({ seed }: { seed: string }) {
  const n = 11
  let h = 0
  for (const c of seed) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0
  const cells: boolean[] = []
  for (let i = 0; i < n * n; i++) {
    h = (Math.imul(h, 1103515245) + 12345) | 0
    cells.push(((h >>> 16) & 1) === 1)
  }
  const finder = (x: number, y: number) =>
    [[0, 0], [n - 3, 0], [0, n - 3]].some(([fx, fy]) => x >= fx && x < fx + 3 && y >= fy && y < fy + 3)
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${n} ${n}`} className="h-36 w-36 rounded-lg bg-white p-2" shapeRendering="crispEdges">
      {cells.map((on, i) => {
        const x = i % n
        const y = Math.floor(i / n)
        const f = finder(x, y)
        return f || on ? <rect key={i} x={x} y={y} width="1" height="1" fill={f ? '#00629b' : '#0f172a'} /> : null
      })}
    </svg>
  )
}

function LinkButton({ href, label, Icon, soon }: { href?: string; label: string; Icon: typeof FaGithub; soon: string }) {
  if (!href) {
    if (!__SHOW_DRAFTS__) return null
    return (
      <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-dashed border-line px-4 py-2.5 text-sm font-semibold text-subtle">
        <Icon aria-hidden="true" className="h-4 w-4" />
        {label} · {soon}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-solid px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00497a]"
    >
      <Icon aria-hidden="true" className="h-4 w-4 transition-transform group-hover:scale-110" />
      {label}
    </a>
  )
}

/**
 * Profile popup: the member's badge drops in on its lanyard and swings to rest;
 * clicking it flips it to a "scan me" back. GitHub / LinkedIn links sit beside it.
 */
export default function ProfileDialog({
  member,
  mandate,
  onClose,
}: {
  member: TeamMember
  mandate: number
  onClose: () => void
}) {
  const { t, lang } = useI18n()
  const [flipped, setFlipped] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const id = badgeId(member.name, mandate)

  useEffect(() => {
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const items = panel.current.querySelectorAll<HTMLElement>('a[href], button')
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return createPortal(
    <div className="lightbox-in fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#02101c]/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-name"
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-3xl items-center gap-8 rounded-3xl border border-line bg-page p-6 pt-12 shadow-2xl sm:p-10 md:grid-cols-[17rem_minmax(0,1fr)]"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={t.team.close}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <FaTimes aria-hidden="true" className="h-4 w-4" />
        </button>

        {/* Lanyard + swinging badge */}
        <div className="relative mx-auto w-60 sm:w-64">
          <span aria-hidden="true" className="badge-strap absolute -top-28 left-1/2 h-28 w-4 -translate-x-1/2 sm:-top-32 sm:h-32" />
          <div className="badge-swing [perspective:1200px]">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-pressed={flipped}
              aria-label={t.team.flip}
              className="badge-flip relative block h-[25rem] w-full text-left"
              data-flipped={flipped}
            >
              <span className="badge-face absolute inset-0">
                <BadgeFace member={member} mandate={mandate} large />
              </span>
              <span className="badge-face badge-back absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-gradient-to-b from-[#002a45] to-brand-solid p-6 text-center text-white shadow-lg">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">IEEE CS ENIT · {mandate}</span>
                <FauxCode seed={id} />
                <span className="font-display text-lg font-extrabold">{t.team.scan}</span>
                <span className="font-mono text-xs text-white/70">ID {id}</span>
              </span>
            </button>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-subtle">
            <FaSyncAlt aria-hidden="true" className="h-3 w-3" />
            {t.team.flipHint}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand">
            {t.team.mandateLabel} {mandate}
          </p>
          <h2 id="profile-name" className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
            {member.name}
          </h2>
          <p className="w-fit rounded-full bg-cs-orange/15 px-3 py-1 text-sm font-bold text-warn">{member.role[lang]}</p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {member.bio ? member.bio[lang] : t.team.roles[member.roleKey]}
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <LinkButton href={member.github} label="GitHub" Icon={FaGithub} soon={t.team.soon} />
            <LinkButton href={member.linkedin} label="LinkedIn" Icon={FaLinkedinIn} soon={t.team.soon} />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
