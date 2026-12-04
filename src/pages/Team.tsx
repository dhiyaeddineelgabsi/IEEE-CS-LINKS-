import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import Seo from '../components/Seo'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import MemberRow from '../components/MemberRow'
import TeamCollage from '../components/TeamCollage'
import RoundTable from '../components/RoundTable'
import ProfileDialog from '../components/ProfileDialog'
import { boards, type TeamMember } from '../data/team'
import { useI18n } from '../i18n'

/** Mandate tabs with a sliding indicator (arrow keys move between tabs). */
function MandateTabs({ value, onChange }: { value: number; onChange: (m: number) => void }) {
  const { t } = useI18n()
  const list = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null)

  useLayoutEffect(() => {
    const el = list.current?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
  }, [value])

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = boards.findIndex((b) => b.mandate === value)
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -2
    if (next === -2) return
    const b = boards[(next + boards.length) % boards.length]
    onChange(b.mandate)
    list.current?.querySelector<HTMLElement>(`#tab-${b.mandate}`)?.focus()
  }

  return (
    <div
      ref={list}
      role="tablist"
      aria-label={t.team.mandates}
      onKeyDown={onKey}
      className="relative mx-auto flex w-fit items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-sm"
    >
      {pill && (
        <span
          aria-hidden="true"
          className="absolute inset-y-1 rounded-full bg-brand-solid transition-all duration-300 ease-out"
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {boards.map((b) => {
        const on = b.mandate === value
        return (
          <button
            key={b.mandate}
            id={`tab-${b.mandate}`}
            type="button"
            role="tab"
            aria-selected={on}
            aria-controls="board-panel"
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(b.mandate)}
            className={`relative z-10 rounded-full px-5 py-2 font-display text-sm font-bold transition-colors ${
              on ? 'text-white' : 'text-muted hover:text-brand'
            }`}
          >
            {t.team.mandateLabel} {b.mandate}
          </button>
        )
      })}
      {__SHOW_DRAFTS__ && boards.length === 1 && (
        <span className="relative z-10 rounded-full px-4 py-2 font-display text-sm font-bold text-subtle/70" title={t.team.pastSoon}>
          {boards[0].mandate - 1} · {t.team.soon}
        </span>
      )}
    </div>
  )
}

type View = 'rows' | 'table'

/** Generic pill tabs with a sliding indicator (used for the view switch). */
function ViewTabs({ value, onChange }: { value: View; onChange: (v: View) => void }) {
  const { t } = useI18n()
  const views: { id: View; label: string; desktopOnly?: boolean }[] = [
    { id: 'rows', label: t.team.viewRows },
    { id: 'table', label: t.team.viewTable, desktopOnly: true },
  ]
  return (
    <div role="tablist" aria-label={t.team.views} className="hidden w-fit gap-1 rounded-full border border-line bg-surface p-1 shadow-sm md:flex">
      {views.map((v) => {
        const on = v.id === value
        return (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(v.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${on ? 'bg-cs-orange text-slate-900' : 'text-muted hover:text-brand'}`}
          >
            {v.label}
          </button>
        )
      })}
    </div>
  )
}

export default function Team() {
  const { t } = useI18n()
  const [mandate, setMandate] = useState(boards[0].mandate)
  const [view, setView] = useState<View>('rows')
  const [open, setOpen] = useState<TeamMember | null>(null)
  const board = boards.find((b) => b.mandate === mandate) ?? boards[0]
  const officers = board.members.filter((m) => m.roleKey !== 'advisor')
  const advisors = board.members.filter((m) => m.roleKey === 'advisor')
  const lastFocus = useRef<HTMLElement | null>(null)

  const openProfile = useCallback((m: TeamMember) => {
    lastFocus.current = document.activeElement as HTMLElement | null
    setOpen(m)
  }, [])
  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => lastFocus.current?.focus())
  }, [])

  return (
    <div className="flex flex-col gap-10">
      <Seo title={t.team.title} description={t.meta.pages.team} path="/team" />
      <header className="flex flex-col items-center gap-6 text-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand">{t.team.eyebrow}</p>
          <h1 className="sr-only">{t.team.title}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">{t.team.lead}</p>
        </div>
        <Reveal className="w-full">
          <TeamCollage members={board.members} title={[t.team.meet, t.team.crew]} accent={String(board.mandate)} onOpen={openProfile} />
        </Reveal>
      </header>

      <MandateTabs value={mandate} onChange={setMandate} />

      <div id="board-panel" role="tabpanel" aria-labelledby={`tab-${board.mandate}`} className="flex flex-col gap-12">
        <section aria-labelledby="officers-heading" className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle id="officers-heading" intro={t.team.officersIntro}>
              {t.team.officers}
            </SectionTitle>
            <ViewTabs value={view} onChange={setView} />
          </div>

          {view === 'table' && (
            <div className="hidden md:block">
              <RoundTable members={board.members} mandate={board.mandate} onOpen={openProfile} />
              <p className="mt-3 text-center text-xs text-subtle">{t.team.tableHint}</p>
            </div>
          )}

          <ul key={board.mandate} className={`flex flex-col gap-10 sm:gap-12 ${view === 'table' ? 'md:hidden' : ''}`}>
            {officers.map((m, i) => (
              <Reveal as="li" key={m.name}>
                <MemberRow member={m} index={i} onBadge={() => openProfile(m)} />
              </Reveal>
            ))}
          </ul>
        </section>

        {advisors.length > 0 && (
          <section aria-labelledby="advisor-heading" className={`flex flex-col gap-8 ${view === 'table' ? 'md:hidden' : ''}`}>
            <SectionTitle id="advisor-heading" intro={t.team.advisorIntro}>
              {t.team.advisor}
            </SectionTitle>
            <ul className="flex flex-col gap-10">
              {advisors.map((m, i) => (
                <Reveal as="li" key={m.name}>
                  <MemberRow member={m} index={officers.length + i} onBadge={() => openProfile(m)} />
                </Reveal>
              ))}
            </ul>
          </section>
        )}
      </div>

      {open && <ProfileDialog member={open} mandate={board.mandate} onClose={close} />}
    </div>
  )
}
