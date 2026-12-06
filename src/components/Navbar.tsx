import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useI18n } from '../i18n'
import ThemedImage from './ThemedImage'
import ThemeToggle from './ThemeToggle'
import LangSwitch from './LangSwitch'
import SoundToggle from './SoundToggle'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative z-10 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
    isActive ? 'text-brand' : 'text-muted hover:text-brand'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
    isActive ? 'bg-brand/10 text-brand' : 'text-fg hover:bg-surface-2'
  }`

export default function Navbar() {
  const { t, path, lang } = useI18n()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const barRef = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useLayoutEffect(() => {
    const measure = () => {
      const active = barRef.current?.querySelector<HTMLElement>('[aria-current="page"]')
      setPill(active ? { left: active.offsetLeft, width: active.offsetWidth } : null)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pathname, lang])

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/events', label: t.nav.events },
    { to: '/workshops', label: t.nav.workshops },
    { to: '/projects', label: t.nav.projects },
    { to: '/team', label: t.nav.team },
    { to: '/achievements', label: t.nav.achievements },
  ]

  // On the home page, the bar floats transparently over the full-screen video until you scroll.
  const overHero = !scrolled && !open && /^\/(fr|en)\/?$/.test(pathname)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'px-3 pt-2'
          : overHero
            ? 'dark bg-gradient-to-b from-[#001a2c]/60 to-transparent'
            : 'border-b border-line/80 bg-surface/90 backdrop-blur'
      }`}
    >
      <nav
        aria-label={t.nav.primary}
        className={`mx-auto flex max-w-xl items-center justify-between px-5 transition-all duration-300 lg:max-w-5xl ${
          scrolled
            ? 'h-12 rounded-full border border-line bg-surface/90 shadow-lg backdrop-blur'
            : 'h-16'
        }`}
      >
        <NavLink
          to={path('/')}
          end
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5"
          aria-label={t.nav.homeLabel}
        >
          <ThemedImage
            light="/cs-logo.png"
            dark="/cs-logo-white.png"
            alt={t.workshops.logoAlt}
            className="h-8 w-auto sm:h-9"
          />
          <span className="hidden font-display text-sm font-bold tracking-wide text-fg sm:block">
            IEEE CS <span className="text-brand">ENIT</span>
          </span>
        </NavLink>

        <div ref={barRef} className="relative hidden items-center gap-1 md:flex">
          {pill && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 my-auto h-8 rounded-full bg-brand/10 transition-all duration-300 ease-out"
              style={{ left: pill.left, width: pill.width }}
            />
          )}
          {links.map((link) => (
            <NavLink key={link.to} to={path(link.to)} end={link.end} className={desktopLink}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <LangSwitch />
          <ThemeToggle />
          <SoundToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-brand/10 hover:text-brand md:hidden"
          >
            {open ? <FaTimes aria-hidden="true" className="h-4 w-4" /> : <FaBars aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className={`bg-surface px-3 py-3 md:hidden ${
            scrolled ? 'mx-auto mt-2 max-w-xl rounded-2xl border border-line shadow-lg' : 'border-t border-line'
          }`}
        >
          <ul className="mx-auto flex max-w-xl flex-col gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={path(link.to)}
                  end={link.end}
                  className={mobileLink}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
