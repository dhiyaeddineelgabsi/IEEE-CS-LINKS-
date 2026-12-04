import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

const logos = [
  { src: '/partners/enit-sb.webp', alt: 'IEEE ENIT Student Branch', w: 600, h: 226 },
  { src: '/partners/cs-tunisia-chapter.webp', alt: 'IEEE Computer Society Tunisia Chapter', w: 600, h: 252 },
  { src: '/partners/ieee-tunisia-section.webp', alt: 'IEEE Tunisia Section', w: 447, h: 252 },
]

export default function Affiliations() {
  const { t } = useI18n()

  return (
    <section aria-labelledby="affiliations-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="affiliations-heading">{t.affiliations.title}</SectionTitle>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max gap-4">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-4"
            >
              {[...logos, ...logos, ...logos].map((logo, i) => (
                <li key={i} className="rounded-2xl border border-line bg-white p-4 shadow-sm">
                  <img
                    src={logo.src}
                    alt={copy === 0 && i < logos.length ? logo.alt : ''}
                    loading="lazy"
                    width={logo.w}
                    height={logo.h}
                    className="h-14 w-auto sm:h-16"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
