import { Link } from 'react-router-dom'
import { FaArrowRight, FaChalkboardTeacher } from 'react-icons/fa'
import Header from '../components/Header'
import SectionTitle from '../components/SectionTitle'
import SocialCard from '../components/SocialCard'
import EventsGrid from '../components/EventsGrid'
import { socialLinks } from '../data/links'
import { useI18n } from '../i18n'

export default function Home() {
  const { t, path } = useI18n()

  return (
    <>
      <Header />

      <section aria-labelledby="follow-heading" className="flex flex-col gap-4 lg:gap-5">
        <SectionTitle id="follow-heading">{t.home.follow}</SectionTitle>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
          {socialLinks.map((link) => (
            <SocialCard key={link.platform} link={link} />
          ))}
        </div>
      </section>

      <section aria-labelledby="workshops-heading" className="flex flex-col gap-4 lg:gap-5">
        <SectionTitle id="workshops-heading">{t.home.workshops}</SectionTitle>

        <Link
          to={path('/workshops')}
          className="group flex items-center gap-5 rounded-2xl border border-line bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_14px_32px_rgba(0,98,155,0.15)] sm:p-6"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand-solid group-hover:text-white">
            <FaChalkboardTeacher aria-hidden="true" className="h-7 w-7" />
          </span>

          <span className="flex-1">
            <span className="block font-display font-bold text-fg">{t.home.workshopsCta}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">
              {t.home.workshopsText}
            </span>
          </span>

          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-line px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-brand transition-all duration-300 group-hover:border-brand group-hover:bg-brand-solid group-hover:text-white sm:inline-flex">
            {t.home.see}
            <FaArrowRight aria-hidden="true" className="h-3 w-3" />
          </span>

          <FaArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-subtle/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand sm:hidden"
          />
        </Link>
      </section>

      <EventsGrid />
    </>
  )
}
