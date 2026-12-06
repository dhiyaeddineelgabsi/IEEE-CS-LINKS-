import type { CSSProperties } from 'react'
import { FaArrowRight, FaCheck, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa'
import { contactEmail } from '../data/links'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'

const IEEE_JOIN = 'https://www.ieee.org/membership/join/'
const IEEE_XPLORE = 'https://ieeexplore.ieee.org/'
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'

/**
 * "Become a member": the vertical "Members" strip and the pitch on the left;
 * on the right a member badge (the same style as the board's on the Team page)
 * listing the benefits, with a link out to IEEE Xplore. When the section scrolls into view, the strip grows,
 * the pitch rises and the badge drops in on its lanyard and swings to rest.
 */
export default function JoinSection() {
  const { t } = useI18n()
  const { ref, seen } = useInView<HTMLElement>()
  const b = t.join.benefits
  const perks: { title: string; url?: string }[] = [
    { title: b.library, url: IEEE_XPLORE },
    ...[b.workshops, b.contests, b.network, b.mentorship, b.projects].map((title) => ({ title })),
  ]
  // Gmail's web compose page, addressed to the chapter (same as the project-idea card)
  const mailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(t.join.contactSubject)}`

  /** Transition timing for one step of the entrance. */
  const at = (ms: number): CSSProperties => ({ transitionDelay: `${ms}ms` })
  const rise = `transition-[opacity,transform] duration-700 ${EASE} ${seen ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`

  return (
    <section
      ref={ref}
      id="join"
      aria-labelledby="join-heading"
      className="grid scroll-mt-24 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12"
    >
      <div className="flex gap-5 sm:gap-8">
        <div
          aria-hidden="true"
          style={{ clipPath: seen ? 'inset(0 0 0 0 round 1rem)' : 'inset(0 0 100% 0 round 1rem)' }}
          className={`relative flex w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-brand-solid to-[#002a45] transition-[clip-path] duration-[900ms] sm:w-20 ${EASE}`}
        >
          <span className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:12px_12px]" />
          <span className="relative -rotate-90 whitespace-nowrap font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{t.join.label}</span>
        </div>
        <div className="flex flex-col justify-center py-4">
          <h2 id="join-heading" style={at(150)} className={`font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl ${rise}`}>
            {t.join.title}
          </h2>
          <p style={at(250)} className={`mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base ${rise}`}>
            {t.join.text}
          </p>
          <div style={at(350)} className={`mt-6 flex flex-wrap gap-3 ${rise}`}>
            <a
              href={IEEE_JOIN}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-cs-orange px-5 py-2.5 font-display text-sm font-bold text-slate-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#ffb83d]"
            >
              {t.join.cta}
              <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={mailCompose}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand transition-colors hover:border-brand"
            >
              <FaEnvelope aria-hidden="true" className="h-3.5 w-3.5" />
              {t.join.contact}
            </a>
          </div>
        </div>
      </div>

      {/* The member badge, hanging from a lanyard */}
      <div className="flex justify-center">
        <div
          style={{ transformOrigin: '50% 0' }}
          className={`flex w-full max-w-sm flex-col items-center motion-reduce:animate-none ${seen ? 'badge-swing' : 'opacity-0'}`}
        >
          <span aria-hidden="true" className="badge-strap h-14 w-7" />
          <span aria-hidden="true" className="-mt-1 h-5 w-12 rounded-md bg-gradient-to-b from-slate-300 to-slate-500 shadow ring-1 ring-black/20" />
          <div className="relative -mt-1 w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_rgba(0,30,55,0.22)]">
            <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/25 ring-1 ring-white/30" />
            <div className="relative flex items-center justify-between bg-gradient-to-r from-[#002a45] via-brand-solid to-[#00497a] px-5 pb-3.5 pt-7 text-white">
              <img src="/cs-logo-white.png" alt="" width={820} height={307} loading="lazy" className="h-7 w-auto" />
              <span className="rounded-full bg-cs-orange px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-slate-900">
                {t.join.card.member}
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-cs-orange" />
            </div>

            <div className="px-5 py-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-warn">{t.join.card.perks}</p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {perks.map((perk) => (
                  <li key={perk.title} className="flex items-center gap-3">
                    <FaCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span className="font-display text-sm font-bold text-fg">{perk.title}</span>
                    {perk.url && (
                      <a
                        href={perk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.join.card.open.replace('{name}', 'IEEE Xplore')}
                        className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cs-orange px-3 py-1 font-display text-xs font-bold text-slate-900 shadow-[0_4px_14px_rgba(250,164,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#ffb83d]"
                      >
                        {t.join.card.visit}
                        <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-dashed border-line px-5 py-2.5 text-center font-mono text-[10px] tracking-wider text-subtle">
              IEEE Computer Society · ENIT SBC
            </p>
            <span
              aria-hidden="true"
              className="block h-5 w-full opacity-60 [background:repeating-linear-gradient(90deg,var(--fg)_0_2px,transparent_2px_4px,var(--fg)_4px_5px,transparent_5px_8px)] [mask-image:linear-gradient(to_bottom,black,transparent)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
