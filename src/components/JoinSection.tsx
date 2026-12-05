import type { CSSProperties } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { socialLinks } from '../data/links'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n'

const IEEE_JOIN = 'https://www.ieee.org/membership/join/'
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'

/**
 * "Become a member": the vertical "Members" strip and the pitch on the left;
 * on the right the benefits as a member pass, a membership card with a
 * perforated stub listing the perks. When the section scrolls into view, the
 * strip grows, the pitch rises, the pass tilts up into place with a sheen
 * across the card, the tear line draws itself and the perks stamp in one by one.
 */
export default function JoinSection() {
  const { t } = useI18n()
  const { ref, seen } = useInView<HTMLElement>()
  const b = t.join.benefits
  const perks = [b.workshops, b.resources, b.contests, b.network]
  const instagram = socialLinks.find((l) => l.platform === 'instagram')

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

      {/* The member pass */}
      <div className="[perspective:1100px]">
        <div
          style={at(200)}
          className={`mx-auto w-full max-w-lg origin-bottom overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_60px_rgba(0,30,55,0.22)] transition-[opacity,transform] duration-[1000ms] ${EASE} ${
            seen ? 'opacity-100 [transform:none]' : 'opacity-0 [transform:rotateX(38deg)_translateY(40px)]'
          }`}
        >
          {/* Card */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#0a74b8] via-brand-solid to-[#002a45] p-5 text-white sm:p-6">
            <span aria-hidden="true" className="absolute inset-0 opacity-15 [background-image:radial-gradient(circle,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:14px_14px]" />
            <span aria-hidden="true" className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-cs-orange/25 blur-3xl" />
            {/* Sheen sweeping across once the pass lands */}
            <span
              aria-hidden="true"
              style={at(1000)}
              className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[1100ms] ease-out motion-reduce:hidden ${
                seen ? 'translate-x-[400%]' : '-translate-x-[150%]'
              }`}
            />
            <div className="relative flex items-start justify-between gap-4">
              <img src="/cs-logo-white.png" alt="" width={820} height={307} loading="lazy" className="h-auto w-28 sm:w-32" />
              <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em]">
                {t.join.card.member}
              </span>
            </div>
            <div className="relative mt-6 flex items-end justify-between gap-4">
              <div>
                <span aria-hidden="true" className="block h-7 w-10 rounded-md bg-gradient-to-br from-[#ffe08a] via-[#faa41a] to-[#c97a00] shadow-inner" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">{t.join.card.holderLabel}</p>
                <p className="font-mono text-base font-bold uppercase tracking-[0.15em] sm:text-lg">{t.join.card.holder}</p>
              </div>
              <p className="text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white/60">
                IEEE CS
                <br />
                ENIT SBC
              </p>
            </div>
          </div>

          {/* Tear line: notches on both sides, a dashed line drawn across */}
          <div aria-hidden="true" className="relative h-5">
            <span className="absolute -left-2.5 top-0 h-5 w-5 rounded-full border border-line bg-page" />
            <span className="absolute -right-2.5 top-0 h-5 w-5 rounded-full border border-line bg-page" />
            <span
              style={at(1100)}
              className={`absolute left-4 top-1/2 h-0 border-t-2 border-dashed border-line transition-[width] duration-700 ease-out motion-reduce:transition-none ${seen ? 'w-[calc(100%-2rem)]' : 'w-0'}`}
            />
          </div>

          {/* Stub: the perks */}
          <div className="px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-warn">{t.join.card.perks}</p>
            <ol className="mt-3 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {perks.map((perk, i) => (
                <li
                  key={perk.title}
                  style={at(1250 + i * 140)}
                  className={`flex gap-3 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                    seen ? 'scale-100 opacity-100' : 'scale-125 opacity-0'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-cs-orange)]"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold text-fg">{perk.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">{perk.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
