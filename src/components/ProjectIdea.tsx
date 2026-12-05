import { useEffect, useId, useRef, useState } from 'react'
import { FaCheck, FaEnvelope, FaGoogle, FaMicrosoft, FaRegCopy } from 'react-icons/fa'
import { contactEmail } from '../data/links'
import { useI18n } from '../i18n'

const KRAFT_BACK = 'linear-gradient(to bottom, #d6ad68, #c99c55)'
const KRAFT_FRONT = 'linear-gradient(160deg, #efcf93, #e2bb76)'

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
      className={`mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] justify-center transition-[grid-template-columns,grid-template-rows,gap] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none md:grid-rows-[auto] ${
        open
          ? 'grid-rows-[auto_1fr] gap-4 md:grid-cols-[minmax(0,42rem)_20rem]'
          : 'grid-rows-[auto_0fr] gap-0 md:grid-cols-[minmax(0,42rem)_0rem]'
      }`}
    >
      {/* a kraft folder ready to be sent: tab, a sheet sticking out, the front pocket */}
      <section aria-labelledby="idea-heading" className="relative pt-7 text-left dark:brightness-[0.92]">
        <div aria-hidden="true" className="absolute left-0 top-0 flex h-9 w-[40%] max-w-56 items-start rounded-t-xl px-4 pt-2" style={{ background: KRAFT_BACK }}>
          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6b4f27]">{c.subject}</span>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-7 rounded-xl rounded-tl-none shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)]" style={{ background: KRAFT_BACK }} />
        <div
          aria-hidden="true"
          className="absolute left-[9%] right-[12%] top-5 h-28 -rotate-[1.5deg] rounded-sm bg-[#fbfaf5] shadow-[0_2px_10px_rgba(0,0,0,0.18)]"
          style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 15px, rgba(0,98,155,0.18) 15px 16px)', backgroundPosition: '0 22px' }}
        />

        <div
          className="relative mt-9 grid items-center gap-5 rounded-xl p-6 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_-6px_18px_-8px_rgba(0,0,0,0.3)] sm:grid-cols-[auto_1fr] sm:gap-7 sm:p-8"
          style={{ background: KRAFT_FRONT }}
        >
          <img src="/projects/idea-lamp.webp" alt="" width={427} height={480} loading="lazy" className="mx-auto w-24 -rotate-6 sm:w-32" />
          <div className="text-center sm:text-left">
            <h2 id="idea-heading" className="font-hand text-4xl font-bold leading-none text-[#0a4f86] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5a4325] sm:text-base">{c.text}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-start">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-solid px-5 py-2.5 font-display text-sm font-bold text-white shadow-[0_6px_16px_-6px_rgba(0,60,110,0.7)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a4f86]"
              >
                <FaEnvelope aria-hidden="true" className="h-3.5 w-3.5" />
                {c.cta}
              </button>
              <span className="font-mono text-xs text-[#6b4f27]">{c.addressee}</span>
            </div>
          </div>
          {/* postmark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-4 flex h-20 w-20 rotate-12 items-center justify-center rounded-full border-2 border-dashed border-[#b0412e]/75 bg-[#f1d39c]/60 p-2 text-center font-mono text-[9px] font-bold uppercase leading-tight tracking-wider text-[#b0412e]/90 sm:right-6"
          >
            {c.stamp}
          </span>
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
