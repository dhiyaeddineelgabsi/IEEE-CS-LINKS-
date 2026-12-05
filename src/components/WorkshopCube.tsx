import type { CSSProperties } from 'react'
import { FaRegCalendar, FaUsers } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import type { EventItem } from '../data/events'
import { formatEventDate } from '../lib/format'
import { useI18n } from '../i18n'
import EventLinkWrapper from './EventLinkWrapper'

export interface WorkshopGroup {
  key: string
  title: string
  /** Sessions, oldest first. */
  sessions: EventItem[]
}

/** Box edge and height; every face and floor mark is sized from these. */
const B = 'var(--b)'
const H = 'var(--h)'

/** Centres an element of the given size on the scene origin, then applies `t`. */
const face = (w: string, h: string, t: string): CSSProperties => ({
  width: w,
  height: h,
  transform: `translate(-50%, -50%) ${t}`,
})

/**
 * One workshop (or a series of sessions) as an exhibition box, after a cubist
 * poster: the title on the lid, the session photos wrapped around two sides,
 * the type spelled on the floor in front, and the dates, place and turnout
 * written on the long shadow. Pure CSS 3D with an orthographic view, so it
 * renders the same on the server; it turns a little on hover.
 */
export default function WorkshopCube({ group }: { group: WorkshopGroup }) {
  const { t, lang } = useI18n()
  const first = group.sessions[0]
  const last = group.sessions[group.sessions.length - 1]
  const n = group.sessions.length
  const kind = t.events.categories[first.category]
  const date = formatEventDate(first.date, n > 1 ? last.date : first.endDate, lang)
  const place = first.online ? t.events.online : first.location
  const attendees = group.sessions.reduce((sum, s) => sum + (s.attendees ?? 0), 0)
  const images = group.sessions.map((s) => s.image).filter((src): src is string => Boolean(src))
  const split = Math.ceil(images.length / 2)
  const front = images.length > 1 ? images.slice(0, split) : images
  const side = images.length > 1 ? images.slice(split) : images
  const wrap = images.length === 1 // one photo wraps around the corner

  const strip = (srcs: string[], half: 'left' | 'right') => (
    <span className="flex h-full w-full overflow-hidden">
      {srcs.map((src) => (
        <span key={src} className="relative h-full flex-1 overflow-hidden border-r border-black/20 last:border-r-0">
          <img
            src={src}
            alt=""
            loading="lazy"
            width={400}
            height={400}
            className={`absolute top-0 h-full max-w-none object-cover ${wrap ? `w-[200%] ${half === 'left' ? 'left-0' : '-left-full'}` : 'left-0 w-full'}`}
          />
        </span>
      ))}
    </span>
  )

  return (
    <EventLinkWrapper
      event={first}
      className="group relative block h-[calc(var(--b)*2.15)] w-full overflow-hidden focus-visible:outline-none [--b:clamp(7.5rem,24vw,11.5rem)] [--h:calc(var(--b)*0.82)] sm:[--b:clamp(7.5rem,15vw,11.5rem)]"
    >
      <span className="sr-only">
        {group.title}, {kind}, {date}
        {place && `, ${place}`}
      </span>

      {/* Scene origin: box centre, a little left and up so the shadow has room */}
      <span
        aria-hidden="true"
        className="absolute left-[42%] top-[46%] block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] [transform:rotateX(-32deg)_rotateY(-45deg)] group-hover:[transform:rotateX(-32deg)_rotateY(-37deg)] group-focus-visible:[transform:rotateX(-32deg)_rotateY(-37deg)] motion-reduce:transition-none"
      >
        {/* Floor: the shadow, the type and the details */}
        <span
          className="absolute left-0 top-0 block [transform-style:preserve-3d]"
          style={face(`calc(${B} * 4)`, `calc(${B} * 4)`, `translateY(calc(${H} / 2)) rotateX(90deg)`)}
        >
          {/* long shadow cast to the right of the box */}
          <span
            className="absolute bg-gradient-to-r from-black/25 via-black/10 to-transparent dark:from-black/60 dark:via-black/25"
            style={{ left: `calc(50% + ${B} / 2)`, top: `calc(50% - ${B} / 2)`, width: `calc(${B} * 1.7)`, height: B }}
          />
          {/* type, in front of the box */}
          <span
            className="absolute flex items-start font-display text-[calc(var(--b)*0.12)] font-black uppercase italic leading-none tracking-[0.18em] text-fg"
            style={{ left: `calc(50% - ${B} / 2)`, top: `calc(50% + ${B} / 2 + ${B} * 0.08)`, width: B }}
          >
            {kind}
          </span>
          {/* details, along the side of the box, written on the shadow */}
          <span
            className="absolute flex origin-top-left -rotate-90 flex-col gap-[calc(var(--b)*0.035)] text-fg"
            style={{ left: `calc(50% + ${B} / 2 + ${B} * 0.1)`, top: `calc(50% + ${B} / 2)`, width: `calc(${B} * 1.1)` }}
          >
            <span className="font-display text-[calc(var(--b)*0.1)] font-extrabold leading-tight">
              {n > 1 ? `${n} ${t.workshops.sessions}` : first.title}
            </span>
            <span className="flex items-center gap-1.5 text-[calc(var(--b)*0.065)] font-medium leading-tight text-muted">
              <FaRegCalendar className="h-[1em] w-[1em] shrink-0" />
              {date}
            </span>
            {place && (
              <span className="flex items-center gap-1.5 text-[calc(var(--b)*0.065)] font-medium leading-tight text-muted">
                <IoLocationSharp className="h-[1em] w-[1em] shrink-0" />
                {place}
              </span>
            )}
            {attendees > 0 && (
              <span className="flex items-center gap-1.5 text-[calc(var(--b)*0.065)] font-medium leading-tight text-muted">
                <FaUsers className="h-[1em] w-[1em] shrink-0" />
                {attendees} {t.events.attendees}
              </span>
            )}
          </span>
        </span>

        {/* Front side */}
        <span className="absolute left-0 top-0 block bg-surface-2" style={face(B, H, `translateZ(calc(${B} / 2))`)}>
          {strip(front, 'left')}
        </span>
        {/* Right side, a shade darker */}
        <span className="absolute left-0 top-0 block bg-surface-2" style={face(B, H, `rotateY(90deg) translateZ(calc(${B} / 2))`)}>
          {strip(side, 'right')}
          <span className="absolute inset-0 bg-black/20" />
        </span>
        {/* Lid: the title */}
        <span
          className="absolute left-0 top-0 block border border-line bg-surface"
          style={face(B, B, `translateY(calc(${H} / -2)) rotateX(90deg)`)}
        >
          <span
            className="absolute left-0 top-full flex origin-top-left -rotate-90 flex-col justify-center gap-[calc(var(--b)*0.04)] p-[calc(var(--b)*0.07)]"
            style={{ width: B, height: B }}
          >
            <span className="font-display text-[calc(var(--b)*0.12)] font-black uppercase leading-[0.92] tracking-tight text-fg [overflow-wrap:break-word] [hyphens:none]">
              {group.title}
            </span>
            <span className="text-[calc(var(--b)*0.06)] font-semibold text-cs-orange">
              {kind} · {first.date.slice(0, 4)}
            </span>
          </span>
        </span>
      </span>
    </EventLinkWrapper>
  )
}
