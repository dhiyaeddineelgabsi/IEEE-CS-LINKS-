import { useEffect, useId, useRef, useState } from 'react'
import { FaCheck, FaEnvelope, FaGoogle, FaMicrosoft, FaRegCopy } from 'react-icons/fa'
import { contactEmail } from '../data/links'
import { useI18n } from '../i18n'

/**
 * "Got a project idea?" call to action. The button opens a panel beside the card that
 * starts a new e-mail to the chapter (address already in the To field, subject
 * and a short template filled in) in Gmail, Outlook or the default mail app.
 */
export default function ProjectIdea() {
  const { t } = useI18n()
  const c = t.projects.idea
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const to = encodeURIComponent(contactEmail)
  const su = encodeURIComponent(c.subject)
  const body = encodeURIComponent(c.body)
  const options = [
    { label: 'Gmail', Icon: FaGoogle, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`, external: true },
    { label: 'Outlook', Icon: FaMicrosoft, href: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${su}&body=${body}`, external: true },
    { label: c.app, Icon: FaEnvelope, href: `mailto:${contactEmail}?subject=${su}&body=${body}`, external: false },
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard unavailable: the address stays visible to copy by hand
    }
  }

  return (
    // Card and panel share a centred grid: opening grows the panel's track
    // from 0 to 20rem, so the card slides left to make room (on phones the
    // panel opens below the card instead), and slides back on closing.
    <div
      ref={wrapRef}
      className={`mx-auto grid w-full max-w-4xl grid-cols-[minmax(0,1fr)] justify-center transition-[grid-template-columns,grid-template-rows,gap] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none md:grid-rows-[auto] ${
        open
          ? 'grid-rows-[auto_1fr] gap-4 md:grid-cols-[minmax(0,32rem)_20rem]'
          : 'grid-rows-[auto_0fr] gap-0 md:grid-cols-[minmax(0,32rem)_0rem]'
      }`}
    >
      {/* a glass folder: a solid back sheet, the idea sheet peeking out, a frosted front pocket and a glass pointer */}
      <section aria-labelledby="idea-heading" className="relative mx-auto w-full max-w-lg pt-10 text-left text-white">
        {/* halo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] -top-6 h-48 rounded-full bg-[#1a86c7]/45 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-[8%] h-24 w-40 rounded-full bg-[#f7c948]/25 blur-3xl" />

        {/* back sheet + its tab */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[3%] bottom-3 top-10 rounded-[1.75rem] bg-gradient-to-b from-[#2390d4] to-[#004a77] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),0_30px_60px_-30px_rgba(0,0,0,0.7)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[3%] top-4 h-10 w-[46%] rounded-t-[1.5rem] bg-[#2390d4] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55)]"
        />

        {/* the idea sheet, blurred by the glass where it goes behind the pocket */}
        <div
          aria-hidden="true"
          className="absolute left-[30%] top-6 flex h-36 w-[34%] -rotate-3 items-start justify-center overflow-hidden rounded-xl bg-[#fbfaf5] pt-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
          style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 15px, rgba(0,98,155,0.18) 15px 16px)', backgroundPosition: '0 22px' }}
        >
          <img src="/projects/idea-lamp.webp" alt="" width={427} height={480} loading="lazy" className="w-14 drop-shadow-[0_0_18px_rgba(247,201,72,0.5)]" />
        </div>

        {/* frosted front pocket: a slanted tab on the left, the body under it */}
        <div className="relative mt-[4.5rem]">
          <div
            aria-hidden="true"
            className="absolute bottom-full left-0 h-8 w-[52%] rounded-tl-[1.5rem] bg-white/[0.14] backdrop-blur-xl [clip-path:polygon(0_0,88%_0,100%_100%,0_100%)]"
          >
            <span className="absolute inset-x-6 top-0 h-px bg-white/60" />
          </div>
          <div className="relative rounded-b-[1.75rem] rounded-tr-[1.75rem] border-x border-b border-white/25 bg-gradient-to-b from-white/[0.14] to-white/[0.06] shadow-[0_30px_60px_-25px_rgba(0,30,60,0.8)] backdrop-blur-xl backdrop-saturate-150">
            <span aria-hidden="true" className="absolute left-[52%] right-6 top-0 h-px bg-white/60" />
            <div className="relative p-6 sm:p-7">
              <h2 id="idea-heading" className="font-hand text-3xl font-bold leading-none text-[#f7c948] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-4xl">
                {c.title}
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/85">{c.text}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f7c948] px-4 py-2 font-display text-sm font-bold text-[#1a1404] shadow-[0_6px_18px_-6px_rgba(247,201,72,0.6)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FaEnvelope aria-hidden="true" className="h-3.5 w-3.5" />
                  {c.cta}
                </button>
                <span className="font-mono text-xs text-white/60">{c.addressee}</span>
              </div>
            </div>
          </div>

          {/* glass pointer */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="idea-pointer pointer-events-none absolute -bottom-6 -right-3 h-16 w-16 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)] sm:-right-6 sm:h-20 sm:w-20"
          >
            <defs>
              <linearGradient id="idea-pointer-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffe7a3" stopOpacity="0.95" />
                <stop offset="1" stopColor="#f7c948" stopOpacity="0.75" />
              </linearGradient>
            </defs>
            <path d="M6 8 L58 26 Q61 27.5 58 29.5 L36 36 L28 58 Q26.5 61 25 58 Z" fill="url(#idea-pointer-fill)" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M12 14 L44 25" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      <div className="min-h-0 min-w-0 overflow-hidden md:self-center">
        <div
          id={panelId}
          role="region"
          aria-label={c.cta}
          inert={!open}
          className={`frame p-3 text-left transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none md:w-80 ${
            open ? 'translate-x-0 opacity-100' : 'opacity-0 md:-translate-x-6'
          }`}
        >
          <p className="px-2 font-mono text-[11px] uppercase tracking-widest text-subtle">{c.to}</p>
          <div className="mt-1 flex items-center gap-2 rounded-lg bg-surface-2 px-3 py-2">
            <span className="flex-1 truncate font-mono text-sm text-fg">{contactEmail}</span>
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? c.copied : c.copy}
              title={copied ? c.copied : c.copy}
              className="flex h-7 w-7 items-center justify-center rounded-md text-muted transition hover:bg-surface hover:text-brand"
            >
              {copied ? <FaCheck aria-hidden="true" className="h-3.5 w-3.5 text-brand" /> : <FaRegCopy aria-hidden="true" className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-3 px-2 font-mono text-[11px] uppercase tracking-widest text-subtle">{c.with}</p>
          <ul className="mt-1 flex flex-col">
            {options.map(({ label, Icon, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-fg transition hover:bg-surface-2 hover:text-brand"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-muted" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
