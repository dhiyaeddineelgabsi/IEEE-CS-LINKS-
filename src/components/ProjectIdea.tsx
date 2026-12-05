import { useEffect, useId, useRef, useState } from 'react'
import { FaCheck, FaEnvelope, FaGoogle, FaMicrosoft, FaRegCopy } from 'react-icons/fa'
import { contactEmail } from '../data/links'
import { useI18n } from '../i18n'

/** Folder greys tinted IEEE blue, built like the project folders (see ProjectFolder). */
const tint = (share: number, base: string) => `color-mix(in srgb, #00629b ${share}%, ${base})`
const BACK = tint(55, '#2a2c31')
const FRONT = tint(32, '#1f2125')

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
      {/* the same folder as the projects': back sheet + tab, a sheet sticking out, front pocket + tab */}
      <section aria-labelledby="idea-heading" className="relative mx-auto w-full max-w-lg pt-8 text-left text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-8 rounded-2xl rounded-tr-none shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4),0_30px_60px_-30px_rgba(0,0,0,0.8)]"
          style={{ background: `linear-gradient(to bottom, ${BACK}, ${tint(30, '#141518')} 55%)` }}
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-8 w-[34%] rounded-t-2xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4)]"
          style={{ background: BACK }}
        >
          <span className="absolute right-4 top-2.5 h-0 w-0 border-x-[6px] border-b-[10px] border-x-transparent border-b-[#f7c948]" />
        </div>
        <span
          aria-hidden="true"
          className="absolute right-[34%] top-4 h-4 w-4"
          style={{ background: `radial-gradient(circle at 0 0, transparent 1rem, ${BACK} 1rem)` }}
        />
        <span aria-hidden="true" className="absolute left-4 top-10 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
          {c.subject}
        </span>

        {/* the idea, a ruled sheet waiting in the folder */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[5%] top-[3.75rem] h-20 rounded-lg bg-[#fbfaf5] shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
          style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 15px, rgba(0,98,155,0.2) 15px 16px)', backgroundPosition: '0 20px' }}
        />

        <div
          className="relative mx-[1.2%] mt-[5rem] rounded-b-2xl rounded-tl-2xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.22),0_-12px_40px_-10px_rgba(0,0,0,0.6)]"
          style={{ background: `linear-gradient(to bottom, ${FRONT}, ${tint(16, '#111214')})` }}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-full right-0 h-7 w-[68%] rounded-t-2xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.22)]"
            style={{ background: FRONT }}
          />
          <span
            aria-hidden="true"
            className="absolute -top-4 right-[68%] h-4 w-4"
            style={{ background: `radial-gradient(circle at 0 0, transparent 1rem, ${FRONT} 1rem)` }}
          />
          {/* postmark, on the pocket's tab */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-11 right-4 flex h-16 w-16 rotate-12 items-center justify-center rounded-full border-2 border-dashed border-[#f7c948]/70 p-2 text-center font-mono text-[8px] font-bold uppercase leading-tight tracking-wider text-[#f7c948]/90"
          >
            {c.stamp}
          </span>

          <div className="relative grid grid-cols-[auto_1fr] items-center gap-4 p-5 sm:gap-5 sm:p-6">
            <img src="/projects/idea-lamp.webp" alt="" width={427} height={480} loading="lazy" className="w-16 -rotate-6 drop-shadow-[0_0_24px_rgba(247,201,72,0.35)] sm:w-20" />
            <div>
              <h2 id="idea-heading" className="font-hand text-3xl font-bold leading-none text-[#f7c948] sm:text-4xl">
                {c.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{c.text}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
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
                <span className="font-mono text-xs text-white/50">{c.addressee}</span>
              </div>
            </div>
          </div>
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
