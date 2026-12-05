import { FaArrowRight } from 'react-icons/fa'
import { socialLinks } from '../data/links'
import { ieeeSupporters, sponsors, type Sponsor } from '../data/sponsors'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

function LogoCell({ sponsor }: { sponsor: Sponsor }) {
  const cell = `group flex h-28 items-center justify-center p-5 transition-colors duration-300 ${
    sponsor.onDark ? 'bg-[#00497a] hover:bg-[#003a61]' : 'bg-white hover:bg-[#f1f7fc]'
  }`
  const img = (
    <img
      src={sponsor.logo}
      alt={sponsor.url ? '' : sponsor.name}
      loading="lazy"
      width={sponsor.width}
      height={sponsor.height}
      className="max-h-14 w-auto max-w-full object-contain grayscale-[35%] transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
    />
  )

  return (
    <li className="contents">
      {sponsor.url ? (
        <a href={sponsor.url} target="_blank" rel="noopener noreferrer" aria-label={sponsor.name} className={cell}>
          {img}
        </a>
      ) : (
        <div className={cell}>{img}</div>
      )}
    </li>
  )
}

/** Sponsors and IEEE support in one joined logo grid, closed by a "become a partner" cell. */
export default function Sponsors() {
  const { t } = useI18n()
  const linkedin = socialLinks.find((l) => l.platform === 'linkedin')

  return (
    <section id="sponsors" aria-labelledby="sponsors-heading" className="flex scroll-mt-24 flex-col gap-6">
      <SectionTitle id="sponsors-heading" intro={t.sponsors.intro}>
        {t.sponsors.title}
      </SectionTitle>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-frame sm:grid-cols-3 lg:grid-cols-4">
        {sponsors.map((s) => (
          <LogoCell key={s.name} sponsor={s} />
        ))}
        {ieeeSupporters.map((s) => (
          <LogoCell key={s.name} sponsor={s} />
        ))}
        {linkedin && (
          <li className="contents">
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-28 flex-col items-center justify-center gap-1 bg-surface p-5 text-center transition-colors hover:bg-brand-solid"
            >
              <span className="font-display text-sm font-extrabold text-fg group-hover:text-white">{t.sponsors.become}</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand group-hover:text-white">
                {t.sponsors.becomeCta}
                <FaArrowRight aria-hidden="true" className="h-2.5 w-2.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        )}
      </ul>
    </section>
  )
}
