import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { socialLinks } from '../data/links'
import { useI18n } from '../i18n'

const icons = { instagram: FaInstagram, facebook: FaFacebookF, linkedin: FaLinkedinIn }

export default function Footer() {
  const { t, path } = useI18n()
  const nav = [
    { to: '/events', label: t.nav.events },
    { to: '/workshops', label: t.nav.workshops },
    { to: '/projects', label: t.nav.projects },
    { to: '/achievements', label: t.station.achievements },
    { to: '/team', label: t.nav.team },
    { to: '/about', label: t.nav.about },
  ]

  return (
    <footer className="relative mt-10 border-t border-line bg-[#080808]">
      <div className="mx-auto grid max-w-xl gap-10 px-5 py-14 lg:max-w-5xl lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-4">
          <Link to={path('/')} className="flex w-fit items-center gap-3">
            <img src="/cs-logo-white.png" alt={t.workshops.logoAlt} width={820} height={307} className="h-10 w-auto" />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {t.chapter.affiliation}. {t.footer.tagline}
          </p>
          <img src="/enit-branch-white.png" alt={t.footer.branchAlt} className="h-auto w-36 opacity-80" />
          <ul className="flex gap-2">
            {socialLinks.map((l) => {
              const Icon = icons[l.platform]
              return (
                <li key={l.platform}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-cs-orange hover:text-cs-orange"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm">
          <nav aria-label={t.footer.explore}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">{t.footer.explore}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={path(n.to)} className="text-fg/85 transition-colors hover:text-cs-orange">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">IEEE</p>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a href="https://www.computer.org/" target="_blank" rel="noopener noreferrer" className="text-fg/85 transition-colors hover:text-cs-orange">
                  {t.footer.ieeeCs}
                </a>
              </li>
              <li>
                <a href="https://www.ieee.org/" target="_blank" rel="noopener noreferrer" className="text-fg/85 transition-colors hover:text-cs-orange">
                  IEEE.org
                </a>
              </li>
              <li>
                <a href="https://www.ieee.org/membership/join/" target="_blank" rel="noopener noreferrer" className="text-fg/85 transition-colors hover:text-cs-orange">
                  {t.join.cta}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-xl px-5 py-5 text-xs text-subtle lg:max-w-5xl">
          © {new Date().getFullYear()} {t.chapter.name} {t.chapter.chapter} · {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
