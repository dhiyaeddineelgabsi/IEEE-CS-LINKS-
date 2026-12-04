import { NavLink } from 'react-router-dom'
import { useI18n } from '../i18n'
import ThemedImage from './ThemedImage'
import ThemeToggle from './ThemeToggle'
import LangSwitch from './LangSwitch'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? 'bg-brand/10 text-brand'
      : 'text-muted hover:bg-brand/10 hover:text-brand'
  }`

export default function Navbar() {
  const { t, path } = useI18n()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-surface/85 backdrop-blur">
      <nav
        aria-label={t.nav.primary}
        className="mx-auto flex h-16 max-w-xl items-center justify-between px-5 lg:max-w-5xl"
      >
        <NavLink to={path('/')} end className="flex items-center gap-2.5" aria-label={t.nav.homeLabel}>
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

        <div className="flex items-center gap-0.5 sm:gap-1">
          <NavLink to={path('/')} end className={linkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to={path('/workshops')} className={linkClass}>
            {t.nav.workshops}
          </NavLink>
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-line" />
          <LangSwitch />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
