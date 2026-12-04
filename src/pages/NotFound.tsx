import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t, path } = useI18n()
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <Seo title={t.notFound.title} noindex />
      <p className="font-display text-7xl font-extrabold text-brand">404</p>
      <h1 className="font-display text-2xl font-extrabold text-fg">{t.notFound.title}</h1>
      <p className="text-sm text-muted">{t.notFound.text}</p>
      <Link
        to={path('/')}
        className="mt-2 rounded-full bg-brand-solid px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#00497a]"
      >
        {t.notFound.cta}
      </Link>
    </div>
  )
}
