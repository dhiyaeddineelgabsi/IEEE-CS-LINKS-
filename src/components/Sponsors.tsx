import { FaArrowRight } from 'react-icons/fa'
import { socialLinks } from '../data/links'
import { ieeeSupporters, sponsors, type Sponsor } from '../data/sponsors'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

/**
 * One logo tile. Every logo is a single-colour mark painted in the current text
 * colour, so the whole wall reads as one set in light and dark mode; it turns
 * IEEE blue on hover.
 */
function LogoCell({ sponsor }: { sponsor: Sponsor }) {
  const cell = 'group flex h-28 items-center justify-center bg-surface p-6 text-subtle transition-colors duration-300 hover:bg-surface-2 hover:text-brand'
  // Wide logos fill the width, tall ones the height, so they carry similar visual weight
  const wide = sponsor.width / sponsor.height > 2
  const mark = (
    <span
      role="img"
      aria-label={sponsor.name}
      style={{
        aspectRatio: `${sponsor.width} / ${sponsor.height}`,
        maskImage: `url(${sponsor.logo})`,
        WebkitMaskImage: `url(${sponsor.logo})`,
      }}
      className={`block bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] transition-transform duration-300 group-hover:scale-105 ${
        wide ? 'w-full max-w-[9.5rem]' : 'h-full max-h-16'
      }`}
    />
  )

  return (
    <li className="contents">
      {sponsor.url ? (
        <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={cell}>
          {mark}
        </a>
      ) : (
        <div className={cell}>{mark}</div>
      )}
    </li>
  )
}

/**
 * Sponsors and IEEE support under a "Trusted by partners and the industry"
 * line, in one joined wall of single-colour logos closed by a "become a partner" cell.
 */
export default function Sponsors() {
  const { t } = useI18n()
  const linkedin = socialLinks.find((l) => l.platform === 'linkedin')

  return (
    <section id="sponsors" aria-labelledby="sponsors-heading" className="flex scroll-mt-24 flex-col gap-6">
      <SectionTitle id="sponsors-heading" intro={t.sponsors.intro}>
        {t.sponsors.title}
      </SectionTitle>
      <p className="flex items-center gap-4 text-center font-mono text-xs font-bold uppercase tracking-[0.25em] text-muted">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        {t.sponsors.trusted}
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </p>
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
