import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { FaArrowRight, FaExternalLinkAlt, FaLink, FaPlay, FaRegCalendar, FaRegFilePdf, FaTimes, FaUsers } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { hasDetail, seriesSummaries, type EventItem } from '../data/events'
import { workshops, type ResourceKind } from '../data/workshops'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'
import EventLinkWrapper from './EventLinkWrapper'

export interface WorkshopGroup {
  key: string
  title: string
  /** Sessions, oldest first. */
  sessions: EventItem[]
}

/** One leaf of the unfolding strip: a session, or (for a one-off workshop) its key facts. */
type Leaf = { kind: 'session'; event: EventItem; index: number; half?: 'left' | 'right' } | { kind: 'facts' }

/** Box edge and height; every face and floor mark is sized from these. */
const B = 'var(--b)'
const H = 'var(--h)'
/** Width of the leaves that unfold beyond the box (narrower than a side so they fold inside it). */
const LEAF = `calc(${B} * 0.62)`
const ease = 'ease-[cubic-bezier(0.22,1,0.36,1)]'
const resourceIcons: Record<ResourceKind, typeof FaLink> = { pdf: FaRegFilePdf, video: FaPlay, link: FaLink }

/** Centres an element of the given size on the scene origin, then applies `t`. */
const place = (w: string, h: string, t: string): CSSProperties => ({
  width: w,
  height: h,
  transform: `translate(-50%, -50%) ${t}`,
})

/**
 * Leaves hinged one after another, like a folding screen. Closed, each folds
 * ±170° onto the previous one, so the whole chain tucks inside the box; open,
 * they straighten out one by one, continuing the side they hang from.
 * `side` says which way the chain grows from its hinge.
 */
function Chain({
  leaves,
  side,
  open,
  render,
  i = 0,
}: {
  leaves: Leaf[]
  side: 'left' | 'right'
  open: boolean
  render: (leaf: Leaf) => ReactNode
  i?: number
}) {
  if (!leaves.length) return null
  const [leaf, ...rest] = leaves
  const fold = (side === 'left' ? -170 : 170) * (i % 2 === 0 ? 1 : -1)
  const total = i + leaves.length
  return (
    <span
      className={`absolute top-0 block h-full transition-transform duration-500 ${ease} [transform-style:preserve-3d] motion-reduce:transition-none ${side === 'left' ? 'right-full origin-right' : 'left-full origin-left'}`}
      style={{
        width: LEAF,
        transform: open ? 'rotateY(0deg)' : `rotateY(${fold}deg)`,
        // unfold outwards in turn after the lid lifts; fold back from the far end
        transitionDelay: `${open ? 420 + i * 170 : (total - 1 - i) * 110}ms`,
      }}
    >
      <span className="absolute inset-0 block overflow-hidden [backface-visibility:hidden]">{render(leaf)}</span>
      <span className="absolute inset-0 block border border-black/10 bg-surface-2 [backface-visibility:hidden] [transform:rotateY(180deg)]" />
      <Chain leaves={rest} side={side} open={open} render={render} i={i + 1} />
    </span>
  )
}

/**
 * One workshop (or a series of sessions) as an exhibition box, after a cubist
 * poster: the title on the lid, a photo on each side, the type spelled on the
 * floor in front and the dates, place and turnout written on the long shadow.
 * Clicking it opens the box: the lid lifts and the sides unfold into a strip of
 * leaves wrapped around the corner, one per session (a one-off workshop shows
 * its photo and its key facts), while the description and the resources rise
 * above it. Pure CSS 3D in an orthographic view, so it renders the same on the
 * server.
 */
export default function WorkshopCube({ group }: { group: WorkshopGroup }) {
  const { t, lang } = useI18n()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const first = group.sessions[0]
  const last = group.sessions[group.sessions.length - 1]
  const n = group.sessions.length
  const kind = t.events.categories[first.category]
  const date = formatEventDate(first.date, n > 1 ? last.date : first.endDate, lang)
  const where = first.online ? t.events.online : first.location
  const attendees = group.sessions.reduce((sum, s) => sum + (s.attendees ?? 0), 0)
  const summary = (first.series && seriesSummaries[first.series]?.[lang]) ?? first.summary?.[lang]
  // Slides, videos and links of every session that has a resources page
  const resources = group.sessions
    .flatMap((s) => workshops.find((w) => w.id === s.workshopId)?.resources ?? [])
    .filter((res) => res.url !== '#')
  // Lid title size: shrink it so the longest word never breaks
  const longest = Math.max(...group.title.split(/\s+/).map((w) => w.length))
  const lidSize = Math.min(0.12, 0.86 / (longest * 0.78)).toFixed(3)

  // The strip, left to right: the front side holds the first half (its own face
  // last, by the corner), the right side the rest (its own face first).
  // A one-off workshop wraps its photo around the corner and unfolds its key facts.
  const leaves: Leaf[] = group.sessions.map((event, index) => ({ kind: 'session', event, index }))
  const cut = Math.ceil(leaves.length / 2)
  const frontFace: Leaf = n > 1 ? leaves[cut - 1] : { kind: 'session', event: first, index: 0, half: 'left' }
  const frontMore = n > 1 ? leaves.slice(0, cut - 1).reverse() : [] // unfolds leftwards from the face
  const rightFace: Leaf = n > 1 ? leaves[cut] : { kind: 'session', event: first, index: 0, half: 'right' }
  const rightMore: Leaf[] = n > 1 ? leaves.slice(cut + 1) : [{ kind: 'facts' }] // unfolds further back

  const toggle = () => {
    setOpen((o) => !o)
    // bring the whole opened box (contents included) into view once it has grown
    if (!open) {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      setTimeout(() => root.current?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest' }), 720)
    }
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const detail = 'flex items-center gap-1.5 text-[calc(var(--b)*0.065)] font-medium leading-tight text-muted'

  /** What a leaf (or a side of the closed box) shows. */
  const render = (leaf: Leaf) => {
    if (leaf.kind === 'facts') {
      return (
        <span className="flex h-full w-full flex-col justify-center gap-[calc(var(--b)*0.035)] bg-surface p-[calc(var(--b)*0.06)] text-left [&>span]:text-[calc(var(--b)*0.052)]">
          <span className="font-display !text-[calc(var(--b)*0.072)] font-black uppercase italic leading-none tracking-[0.06em] text-fg">{kind}</span>
          <span className={detail}>
            <FaRegCalendar className="h-[1em] w-[1em] shrink-0" />
            {date}
          </span>
          {where && (
            <span className={detail}>
              <IoLocationSharp className="h-[1em] w-[1em] shrink-0" />
              {where}
            </span>
          )}
          {attendees > 0 && (
            <span className={detail}>
              <FaUsers className="h-[1em] w-[1em] shrink-0" />
              {attendees} {t.events.attendees}
            </span>
          )}
        </span>
      )
    }
    const { event, index, half } = leaf
    const name = n > 1 ? event.title.split(' — ').slice(1).join(' — ') || event.title : event.title
    return (
      <EventLinkWrapper event={event} className="group/leaf relative block h-full w-full bg-[#071a2b] text-left">
        {event.image && (
          <img
            src={event.image}
            alt=""
            loading="lazy"
            width={400}
            height={400}
            className={`absolute top-0 h-full max-w-none object-cover ${half ? `w-[200%] ${half === 'left' ? 'left-0' : '-left-full'}` : 'left-0 w-full'}`}
          />
        )}
        {half !== 'right' && (
        <span
          className={`absolute inset-x-0 bottom-0 flex flex-col gap-[calc(var(--b)*0.015)] bg-gradient-to-t from-black/85 via-black/55 to-transparent p-[calc(var(--b)*0.05)] pt-[calc(var(--b)*0.2)] text-white transition-opacity duration-500 ${open ? 'opacity-100 delay-700' : 'opacity-0'}`}
        >
          {n > 1 && (
            <span className="font-mono text-[calc(var(--b)*0.055)] font-bold tracking-[0.2em] text-cs-orange">{String(index + 1).padStart(2, '0')}</span>
          )}
          <span className="line-clamp-2 font-display text-[calc(var(--b)*0.062)] font-bold leading-tight group-hover/leaf:underline">{name}</span>
          <span className="text-[calc(var(--b)*0.048)] text-white/75">{formatEventDate(event.date, event.endDate, lang)}</span>
        </span>
        )}
      </EventLinkWrapper>
    )
  }

  const turn = open
    ? '[transform:scale(1.06)_rotateX(-28deg)_rotateY(-45deg)] sm:[transform:scale(1.15)_rotateX(-28deg)_rotateY(-45deg)]' // a little bigger once unfolded
    : '[transform:rotateX(-32deg)_rotateY(-45deg)] group-hover:[transform:rotateX(-32deg)_rotateY(-37deg)] group-has-[:focus-visible]:[transform:rotateX(-32deg)_rotateY(-37deg)]'

  return (
    <div
      ref={root}
      className={`group relative w-full overflow-hidden transition-[height] duration-700 ${ease} [--b:clamp(7.5rem,24vw,11.5rem)] [--h:calc(var(--b)*0.82)] sm:[--b:clamp(7.5rem,15vw,11.5rem)] ${open ? 'h-[max(calc(var(--b)*4),32rem)] sm:h-[max(calc(var(--b)*3.3),30rem)]' : 'h-[calc(var(--b)*2.15)]'}`}
    >
      {/* Closed, the whole box is the button that opens it */}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={`absolute inset-0 z-20 block cursor-pointer focus-visible:outline-none ${open ? 'pointer-events-none' : ''}`}
      >
        <span className="sr-only">
          {group.title}, {kind}, {date}
          {where && `, ${where}`}
        </span>
      </button>

      {/* Scene origin: box centre; it sinks when open so the contents can rise above it */}
      <div
        inert={!open}
        className={`absolute block transition-[transform,top,left] duration-700 ${ease} [transform-style:preserve-3d] motion-reduce:transition-none ${turn} ${open ? 'left-1/2 top-[calc(100%-var(--b)*0.95)] sm:left-[73%] sm:top-[57%]' : 'left-[42%] top-[46%]'}`}
      >
        {/* Floor: the shadow, the type and the details, cleared away when open */}
        <span
          aria-hidden="true"
          className={`absolute left-0 top-0 block transition-opacity duration-500 [transform-style:preserve-3d] ${open ? 'opacity-0' : 'opacity-100'}`}
          style={place(`calc(${B} * 4)`, `calc(${B} * 4)`, `translateY(calc(${H} / 2)) rotateX(90deg)`)}
        >
          <span
            className="absolute bg-gradient-to-r from-black/25 via-black/10 to-transparent dark:from-black/60 dark:via-black/25"
            style={{ left: `calc(50% + ${B} / 2)`, top: `calc(50% - ${B} / 2)`, width: `calc(${B} * 1.7)`, height: B }}
          />
          <span
            className="absolute flex items-start font-display text-[calc(var(--b)*0.12)] font-black uppercase italic leading-none tracking-[0.18em] text-fg"
            style={{ left: `calc(50% - ${B} / 2)`, top: `calc(50% + ${B} / 2 + ${B} * 0.08)`, width: B }}
          >
            {kind}
          </span>
          <span
            className="absolute flex origin-top-left -rotate-90 flex-col gap-[calc(var(--b)*0.035)] text-left text-fg"
            style={{ left: `calc(50% + ${B} / 2 + ${B} * 0.1)`, top: `calc(50% + ${B} / 2)`, width: `calc(${B} * 1.1)` }}
          >
            <span className="font-display text-[calc(var(--b)*0.1)] font-extrabold leading-tight">
              {n > 1 ? `${n} ${t.workshops.sessions}` : first.title}
            </span>
            <span className={detail}>
              <FaRegCalendar className="h-[1em] w-[1em] shrink-0" />
              {date}
            </span>
            {where && (
              <span className={detail}>
                <IoLocationSharp className="h-[1em] w-[1em] shrink-0" />
                {where}
              </span>
            )}
            {attendees > 0 && (
              <span className={detail}>
                <FaUsers className="h-[1em] w-[1em] shrink-0" />
                {attendees} {t.events.attendees}
              </span>
            )}
          </span>
        </span>

        {/* Soft shadow under the unfolded strip */}
        <span
          aria-hidden="true"
          className={`absolute left-0 top-0 block rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.28),transparent)] transition-opacity duration-700 dark:bg-[radial-gradient(closest-side,rgba(0,0,0,0.6),transparent)] ${open ? 'opacity-100 delay-500' : 'opacity-0'}`}
          style={place(`calc(${B} * 2.6)`, `calc(${B} * 2.6)`, `translateY(calc(${H} / 2 + 1px)) rotateX(90deg)`)}
        />

        {/* Inside of the box: bottom, back and left walls */}
        <span aria-hidden="true" className="absolute left-0 top-0 block bg-black/30 dark:bg-black/60" style={place(B, B, `translateY(calc(${H} / 2 - 1px)) rotateX(90deg)`)} />
        <span aria-hidden="true" className="absolute left-0 top-0 block border border-black/10 bg-surface-2" style={place(B, H, `translateZ(calc(${B} / -2))`)} />
        <span aria-hidden="true" className="absolute left-0 top-0 block border border-black/10 bg-surface-2 brightness-90" style={place(B, H, `rotateY(-90deg) translateZ(calc(${B} / 2))`)} />

        {/* Front side, with its leaves unfolding to the left */}
        <span className="absolute left-0 top-0 block [transform-style:preserve-3d]" style={place(B, H, `translateZ(calc(${B} / 2))`)}>
          <span className="absolute inset-0 block overflow-hidden">{render(frontFace)}</span>
          <Chain leaves={frontMore} side="left" open={open} render={render} />
        </span>
        {/* Right side, a shade darker, with its leaves unfolding further back */}
        <span className="absolute left-0 top-0 block [transform-style:preserve-3d]" style={place(B, H, `rotateY(90deg) translateZ(calc(${B} / 2))`)}>
          <span className="absolute inset-0 block overflow-hidden">
            {render(rightFace)}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/15" />
          </span>
          <Chain leaves={rightMore} side="right" open={open} render={render} />
        </span>

        {/* Lid: lifts off first and floats above the open box */}
        <span aria-hidden="true" className="absolute left-0 top-0 block [transform-style:preserve-3d]" style={place(B, B, `translateY(calc(${H} / -2)) rotateX(90deg)`)}>
          <span
            className={`absolute inset-0 block border border-line bg-surface transition-transform duration-700 ${ease} motion-reduce:transition-none`}
            style={{ transform: open ? `translateZ(calc(${H} * 0.45))` : 'none' }}
          >
            <span
              className="absolute left-0 top-full flex origin-top-left -rotate-90 flex-col justify-center gap-[calc(var(--b)*0.04)] p-[calc(var(--b)*0.07)] text-left"
              style={{ width: B, height: B }}
            >
              <span className="font-display font-black uppercase leading-[0.92] tracking-tight text-fg" style={{ fontSize: `calc(${B} * ${lidSize})` }}>
                {group.title}
              </span>
              <span className="text-[calc(var(--b)*0.06)] font-semibold text-cs-orange">
                {kind} · {first.date.slice(0, 4)}
              </span>
            </span>
          </span>
        </span>
      </div>

      {/* Contents: the description and the resources rise out of the open box */}
      <div
        id={panelId}
        role="region"
        aria-label={group.title}
        inert={!open}
        className={`absolute left-1/2 top-3 z-10 flex max-h-[calc(100%-var(--b)*2.05)] w-[min(94%,26rem)] origin-bottom sm:left-[3%] sm:top-1/2 sm:max-h-[92%] sm:w-[min(36%,26rem)] sm:origin-right flex-col gap-3 overflow-y-auto rounded-2xl border border-line bg-surface/95 p-5 text-left shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur transition-[opacity,transform] duration-500 ${ease} motion-reduce:transition-none ${open ? 'translate-x-[-50%] translate-y-0 scale-100 opacity-100 delay-[900ms] sm:translate-x-0 sm:-translate-y-1/2' : 'pointer-events-none translate-x-[-50%] translate-y-1/3 scale-50 opacity-0 sm:translate-x-1/4 sm:-translate-y-1/2'}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-cs-orange">
              {kind} · {date}
            </span>
            <h3 className="font-display text-lg font-extrabold leading-snug text-fg">{group.title}</h3>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.workshops.close}
            className="shrink-0 rounded-full border border-line p-2 text-muted transition-colors hover:border-cs-orange hover:text-fg"
          >
            <FaTimes aria-hidden="true" className="h-3 w-3" />
          </button>
        </div>

        {summary && <p className="text-sm leading-relaxed text-muted">{summary}</p>}

        <div className="flex flex-col gap-2">
          <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-subtle">{t.workshops.resources}</h4>
          {resources.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {resources.map((res) => {
                const Icon = resourceIcons[res.kind]
                return (
                  <li key={res.url}>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/r flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-3 py-2.5 transition-colors hover:border-cs-orange"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cs-orange/15 text-cs-orange">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-semibold text-fg">{res.title[lang]}</span>
                        <span className="text-xs text-subtle">{res.meta[lang]}</span>
                      </span>
                      <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3 shrink-0 text-subtle transition-colors group-hover/r:text-cs-orange" />
                    </a>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="text-xs text-subtle">{t.workshops.noResources}</p>
          )}
        </div>

        {n === 1 && (
          <EventLinkWrapper
            event={first}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-cs-orange px-4 py-2 font-display text-xs font-bold text-slate-900 transition-transform hover:-translate-y-0.5"
          >
            {hasDetail(first) ? t.events.view : t.events.vtools}
            {hasDetail(first) ? <FaArrowRight aria-hidden="true" className="h-2.5 w-2.5" /> : <FaExternalLinkAlt aria-hidden="true" className="h-2.5 w-2.5" />}
          </EventLinkWrapper>
        )}
      </div>
    </div>
  )
}
