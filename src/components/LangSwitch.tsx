import { Link, useLocation } from 'react-router-dom'
import { useI18n, type Lang } from '../i18n'

export default function LangSwitch() {
  const { lang, t } = useI18n()
  const { pathname, search, hash } = useLocation()
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  const rest = pathname.replace(/^\/(fr|en)/, '')

  return (
    <Link
      to={`/${other}${rest}${search}${hash}`}
      hrefLang={other}
      lang={other}
      onClick={() => {
        try {
          localStorage.setItem('lang', other)
        } catch {
          /* storage unavailable */
        }
      }}
      aria-label={t.nav.switchTo}
      className="rounded-full px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-muted transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
    >
      {other}
    </Link>
  )
}
