import { Link, useLocation } from 'react-router-dom'
import { useI18n, type Lang } from '../i18n'

const langs: Lang[] = ['fr', 'en']

/** Segmented FR | EN control: the current language is highlighted, the other one is a link. */
export default function LangSwitch() {
  const { lang, t } = useI18n()
  const { pathname, search, hash } = useLocation()
  const rest = pathname.replace(/^\/(fr|en)/, '')

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-line bg-surface-2 p-0.5 font-display text-[11px] font-bold uppercase tracking-wider"
    >
      {langs.map((code) =>
        code === lang ? (
          <span
            key={code}
            lang={code}
            aria-current="true"
            className="rounded-full bg-brand-solid px-2.5 py-1 text-white"
          >
            {code}
          </span>
        ) : (
          <Link
            key={code}
            to={`/${code}${rest}${search}${hash}`}
            hrefLang={code}
            lang={code}
            aria-label={t.nav.switchTo}
            data-sound="toggle" onClick={() => {
              try {
                localStorage.setItem('lang', code)
              } catch {
                /* storage unavailable */
              }
            }}
            className="relative rounded-full px-2.5 py-1 text-muted after:absolute after:-inset-y-2 after:inset-x-0 transition-colors duration-200 hover:text-brand"
          >
            {code}
          </Link>
        ),
      )}
    </div>
  )
}
