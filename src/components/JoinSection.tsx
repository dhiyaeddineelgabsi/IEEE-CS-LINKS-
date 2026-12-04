import { FaArrowRight, FaBookOpen, FaCode, FaTrophy, FaUsers } from 'react-icons/fa'
import { socialLinks } from '../data/links'
import { useI18n } from '../i18n'
import Reveal from './Reveal'

const IEEE_JOIN = 'https://www.ieee.org/membership/join/'

/** "Become a member": a torn label strip, the pitch, and the benefits stacked on the right. */
export default function JoinSection() {
  const { t } = useI18n()
  const b = t.join.benefits
  const benefits = [
    { Icon: FaCode, ...b.workshops },
    { Icon: FaBookOpen, ...b.resources },
    { Icon: FaTrophy, ...b.contests },
    { Icon: FaUsers, ...b.network },
  ]
  const instagram = socialLinks.find((l) => l.platform === 'instagram')

  return (
    <section id="join" aria-labelledby="join-heading" className="grid scroll-mt-24 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
      <div className="flex gap-5 sm:gap-8">
        <div
          aria-hidden="true"
          className="paper flex w-16 shrink-0 items-center justify-center bg-[var(--paper)] [clip-path:polygon(0_0,100%_2%,92%_10%,100%_22%,90%_35%,100%_50%,92%_63%,100%_78%,90%_90%,100%_100%,0_100%)] sm:w-20"
        >
          <span className="heading-xl -rotate-90 whitespace-nowrap text-4xl text-[#15130f] sm:text-5xl">{t.join.label}</span>
        </div>
        <div className="flex flex-col justify-center py-4">
          <h2 id="join-heading" className="heading-xl text-5xl text-fg sm:text-6xl">
            {t.join.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">{t.join.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={IEEE_JOIN}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-cs-orange px-5 py-2.5 font-display font-bold text-[#0b0b0b] shadow-[4px_4px_0_#f5f1e8] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#f5f1e8]"
            >
              {t.join.cta}
              <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </a>
            {instagram && (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 font-display font-bold text-fg transition-colors hover:border-brand hover:text-brand"
              >
                {t.join.contact}
              </a>
            )}
          </div>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {benefits.map(({ Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 90}>
            <div className="flex gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-brand/60">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cs-orange/10 text-cs-orange">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-display font-bold text-fg">{title}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-muted">{text}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
