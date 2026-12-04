import { useEffect, useRef } from 'react'
import type { IconType } from 'react-icons'
import { Link } from 'react-router-dom'
import { FaCalendarAlt, FaHistory, FaHandshake, FaRocket, FaTrophy, FaUsers } from 'react-icons/fa'
import { events } from '../data/events'
import { projects } from '../data/projects'
import { achievements } from '../data/achievements'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

type Module = { to: string; label: string; sub: string; Icon: IconType }

// Ring geometry in % of the panel: centre, horizontal and vertical radii.
const CX = 50
const CY = 50
const RX = 38
const RY = 31

const place = (angle: number) => {
  const depth = Math.sin(angle) // -1 = back, 1 = front
  return {
    left: CX + Math.cos(angle) * RX,
    top: CY + Math.sin(angle) * RY,
    scale: 0.78 + (depth + 1) * 0.12,
    opacity: 0.55 + (depth + 1) * 0.225,
    z: Math.round((depth + 1) * 10),
  }
}

/**
 * "Explore the station": the main sections as modules on a slowly rotating ring.
 * Hovering or focusing a module stops the ring and brings it to the front.
 * Plain links underneath (keyboard + SEO friendly); a simple grid on phones.
 */
export default function StationRing() {
  const { t, path, lang } = useI18n()
  const modules: Module[] = [
    { to: path('/events'), label: t.station.events, sub: `${events.length}+ ${t.events.count}`, Icon: FaCalendarAlt },
    { to: path('/projects'), label: t.station.projects, sub: `${projects.length} ${t.station.projectsSub}`, Icon: FaRocket },
    { to: path('/about#history'), label: t.station.history, sub: t.station.historySub, Icon: FaHistory },
    { to: path('/achievements'), label: t.station.achievements, sub: achievements.length ? `${achievements.length} ${t.station.achievementsSub}` : t.station.soon, Icon: FaTrophy },
    { to: `/${lang}#sponsors`, label: t.station.sponsors, sub: t.station.sponsorsSub, Icon: FaHandshake },
    { to: path('/team'), label: t.station.team, sub: t.station.teamSub, Icon: FaUsers },
  ]
  const n = modules.length
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const focus = useRef(-1)
  const statusRef = useRef<HTMLSpanElement>(null)
  // Module 0 starts at the front (angle π/2).
  const base = (i: number, a: number) => a + Math.PI / 2 + (i / n) * Math.PI * 2

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let a = 0
    let speed = still ? 0 : 0.0016
    let raf = 0
    let visible = true

    const apply = () => {
      refs.current.forEach((el, i) => {
        if (!el) return
        const p = place(base(i, a))
        el.style.left = `${p.left}%`
        el.style.top = `${p.top}%`
        el.style.opacity = String(focus.current === i ? 1 : p.opacity)
        el.style.zIndex = String(focus.current === i ? 30 : p.z)
        el.style.transform = `translate(-50%, -50%) scale(${focus.current === i ? 1.08 : p.scale})`
      })
    }

    const tick = () => {
      const f = focus.current
      if (f >= 0) {
        // Rotate the shortest way so the focused module reaches the front.
        const target = -(f / n) * Math.PI * 2
        const diff = ((((target - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2)) - Math.PI
        a += still ? diff : diff * 0.08
        speed = 0
      } else if (!still) {
        speed += (0.0016 - speed) * 0.03
        a += speed
      }
      apply()
      if (statusRef.current) statusRef.current.textContent = f >= 0 ? `${t.station.aligning} ▸ ${modules[f].label}` : t.station.nominal
      raf = requestAnimationFrame(tick)
    }

    const panel = refs.current[0]?.closest('[data-station]')
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    if (panel) io.observe(panel)
    apply()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
    // Labels only change with the language; geometry lives in refs.
  }, [lang, n])

  return (
    <section aria-labelledby="station-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="station-heading">{t.station.title}</SectionTitle>

      <div
        data-station
        className="relative hidden h-[26rem] overflow-hidden rounded-3xl border border-[#1e2c46] bg-[#04070e] shadow-[0_20px_60px_rgba(0,20,40,0.45)] sm:block"
      >
        <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(210,228,255,0.7)_0.6px,transparent_0.6px)] [background-size:38px_38px]" />
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="rgba(80,120,160,0.55)" strokeWidth="10" vectorEffect="non-scaling-stroke" />
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="rgba(143,208,247,0.55)" strokeWidth="1" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" className="station-dash" />
          {modules.map((_, i) => {
            const an = (i / n) * Math.PI * 2
            return (
              <line key={i} x1={CX} y1={CY} x2={CX + Math.cos(an) * RX} y2={CY + Math.sin(an) * RY} stroke="rgba(143,208,247,0.14)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            )
          })}
        </svg>

        <div aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#8fd0f7]/50 bg-[#0b1322] shadow-[0_0_40px_rgba(77,180,239,0.25)]">
          <img src="/cs-logo-white.png" alt="" width={820} height={307} className="w-16" />
        </div>

        <p className="pointer-events-none absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
          IEEE CS ENIT · {t.station.label}
          <span ref={statusRef} className="mt-1 block text-[#faa41a]">{t.station.nominal}</span>
        </p>

        <ul>
          {modules.map((m, i) => {
            const p = place(base(i, 0))
            return (
              <li
                key={m.label}
                ref={(el) => {
                  refs.current[i] = el
                }}
                style={{ left: `${p.left}%`, top: `${p.top}%`, opacity: p.opacity, zIndex: p.z, transform: `translate(-50%, -50%) scale(${p.scale})` }}
                className="absolute"
                onMouseEnter={() => (focus.current = i)}
                onMouseLeave={() => (focus.current = -1)}
                onFocus={() => (focus.current = i)}
                onBlur={() => (focus.current = -1)}
              >
                <Link
                  to={m.to}
                  className="group flex w-44 items-center gap-3 rounded-xl border border-[#8fd0f7]/40 bg-[#0b1322]/95 px-3 py-2.5 text-left shadow-lg backdrop-blur transition-colors duration-200 hover:border-[#faa41a] hover:bg-[#1b1206] focus-visible:border-[#faa41a]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#8fd0f7]/10 text-[#8fd0f7] transition-colors group-hover:bg-[#faa41a]/15 group-hover:text-[#faa41a]">
                    <m.Icon aria-hidden={true} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold text-white">{m.label}</span>
                    <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-white/55">{m.sub}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:hidden">
        {modules.map((m) => (
          <li key={m.label}>
            <Link to={m.to} className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-surface p-4 shadow-sm transition-colors hover:border-brand">
              <m.Icon aria-hidden={true} className="h-5 w-5 text-brand" />
              <span className="font-display text-sm font-bold text-fg">{m.label}</span>
              <span className="text-xs text-subtle">{m.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
