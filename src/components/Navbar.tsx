import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useI18n } from '../i18n'
import ThemedImage from './ThemedImage'
import ThemeToggle from './ThemeToggle'
import LangSwitch from './LangSwitch'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
    isActive ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-brand/10 hover:text-brand'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
    isActive ? 'bg-brand/10 text-brand' : 'text-fg hover:bg-surface-2'
  }`

export default function Navbar() {
  const { t, path } = useI18n()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/events', label: t.nav.events },
    { to: '/workshops', label: t.nav.workshops },
    { to: '/projects', label: t.nav.projects },
    { to: '/team', label: t.nav.team },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-surface/90 backdrop-blur">
      <nav
        aria-label={t.nav.primary}
        className="mx-auto flex h-16 max-w-xl items-center justify-between px-5 lg:max-w-5xl"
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

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={path(link.to)} end={link.end} className={desktopLink}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <LangSwitch />
          <ThemeToggle />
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
        <div id="mobile-menu" className="border-t border-line bg-surface px-3 py-3 md:hidden">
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
