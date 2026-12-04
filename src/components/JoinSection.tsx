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
          className="relative flex w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-brand-solid to-[#002a45] sm:w-20"
        >
          <span className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:12px_12px]" />
          <span className="relative -rotate-90 whitespace-nowrap font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{t.join.label}</span>
        </div>
        <div className="flex flex-col justify-center py-4">
          <h2 id="join-heading" className="font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
            {t.join.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">{t.join.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={IEEE_JOIN}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-5 py-2.5 font-display text-sm font-bold text-slate-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#ffb83d]"
            >
              {t.join.cta}
              <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </a>
            {instagram && (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand transition-colors hover:border-brand"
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
            <div className="group flex gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm transition-all duration-300 hover:translate-x-1 hover:border-brand">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand-solid group-hover:text-white">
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
