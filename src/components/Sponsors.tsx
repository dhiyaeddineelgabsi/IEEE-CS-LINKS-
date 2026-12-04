import { FaArrowRight } from 'react-icons/fa'
import { socialLinks } from '../data/links'
import { ieeeSupporters, sponsors, type Sponsor } from '../data/sponsors'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

function LogoCell({ sponsor }: { sponsor: Sponsor }) {
  const cell = `group flex h-28 items-center justify-center p-5 transition-colors duration-300 sm:h-32 ${
    sponsor.onDark ? 'bg-[#0b0b0b] hover:bg-[#151515]' : 'bg-white hover:bg-[#fff7e6]'
  }`
  const img = (
    <img
      src={sponsor.logo}
      alt={sponsor.url ? '' : sponsor.name}
      loading="lazy"
      width={sponsor.width}
      height={sponsor.height}
      className="max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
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

/** "Backed by": one joined grid of logo cells (sponsors first, then IEEE support). */
export default function Sponsors() {
  const { t } = useI18n()
  const all = [...sponsors, ...ieeeSupporters]
  const linkedin = socialLinks.find((l) => l.platform === 'linkedin')

  return (
    <section id="sponsors" aria-labelledby="sponsors-heading" className="flex scroll-mt-24 flex-col gap-10">
      <SectionTitle id="sponsors-heading" intro={t.sponsors.intro}>
        {t.sponsors.title}
      </SectionTitle>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
        {all.map((s) => (
          <LogoCell key={s.name} sponsor={s} />
        ))}
        {linkedin && (
          <li className="contents">
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-28 flex-col items-center justify-center gap-1 bg-[#151515] p-5 text-center transition-colors hover:bg-cs-orange sm:h-32"
            >
              <span className="marker text-lg group-hover:text-[#0b0b0b]">{t.sponsors.become}</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted group-hover:text-[#0b0b0b]">
                {t.sponsors.becomeCta}
                <FaArrowRight aria-hidden="true" className="h-2.5 w-2.5" />
              </span>
            </a>
          </li>
        )}
      </ul>
    </section>
  )
}
