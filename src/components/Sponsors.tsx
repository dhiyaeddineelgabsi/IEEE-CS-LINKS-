import { ieeeSupporters, sponsors, type Sponsor } from '../data/sponsors'
import { useI18n } from '../i18n'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function LogoCard({ sponsor, size }: { sponsor: Sponsor; size: 'lg' | 'sm' }) {
  const card = `flex items-center justify-center rounded-2xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
    sponsor.onDark ? 'border-white/10 bg-[#00497a]' : 'border-line bg-white'
  } ${size === 'lg' ? 'h-28' : 'h-20'}`
  const img = (
    <img
      src={sponsor.logo}
      alt={sponsor.url ? '' : sponsor.name}
      loading="lazy"
      width={sponsor.width}
      height={sponsor.height}
      className={`w-auto max-w-full rounded-md object-contain ${size === 'lg' ? 'max-h-20' : 'max-h-12'}`}
    />
  )

  return sponsor.url ? (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={sponsor.name}
      className={card}
    >
      {img}
    </a>
  ) : (
    <div className={card}>{img}</div>
  )
}

export default function Sponsors() {
  const { t } = useI18n()

  return (
    <section id="sponsors" aria-labelledby="sponsors-heading" className="flex scroll-mt-24 flex-col gap-8">
      <div className="flex flex-col gap-4 lg:gap-5">
        <SectionTitle id="sponsors-heading">{t.sponsors.title}</SectionTitle>
        <p className="mx-auto max-w-xl text-center text-sm text-muted">{t.sponsors.intro}</p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {sponsors.map((s, i) => (
            <Reveal
              as="li"
              key={s.name}
              delay={i * 80}
              className="[&>*]:w-full max-sm:last:odd:col-span-2 max-sm:last:odd:mx-auto max-sm:last:odd:w-[calc(50%-0.375rem)]"
            >
              <LogoCard sponsor={s} size="lg" />
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-center font-display text-sm font-bold uppercase tracking-[0.2em] text-subtle">
          {t.sponsors.ieee}
        </h3>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {ieeeSupporters.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 60} className="[&>*]:w-full">
              <LogoCard sponsor={s} size="sm" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
