import { IoLocationSharp } from 'react-icons/io5'
import { useI18n } from '../i18n'
import ThemedImage from './ThemedImage'

export default function Header() {
  const { t } = useI18n()

  return (
    <section aria-labelledby="page-title" className="flex flex-col items-center text-center">
      <div className="rounded-3xl border border-line/80 bg-surface p-7 shadow-[0_10px_35px_rgba(0,98,155,0.12)] sm:p-9">
        <ThemedImage
          light="/cs-logo.png"
          dark="/cs-logo-white.png"
          alt={t.workshops.logoAlt}
          className="h-auto w-56 sm:w-72"
        />
      </div>

      <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-cs-orange/40 bg-cs-orange/10 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-warn">
        {t.home.badge}
      </span>

      <h1
        id="page-title"
        className="mt-4 font-display text-2xl font-extrabold leading-tight text-fg sm:text-[2rem]"
      >
        {t.chapter.name}
        <span className="block text-brand">{t.chapter.chapter}</span>
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
        {t.chapter.affiliation}
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-muted shadow-sm">
        <IoLocationSharp aria-hidden="true" className="h-4 w-4 text-brand" />
        {t.chapter.location}
      </span>
    </section>
  )
}
