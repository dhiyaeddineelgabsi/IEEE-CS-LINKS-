import { useEffect, useId, useRef, useState } from 'react'
import { FaCheck, FaEnvelope, FaGoogle, FaLightbulb, FaMicrosoft, FaRegCopy } from 'react-icons/fa'
import { contactEmail } from '../data/links'
import { useI18n } from '../i18n'

/**
 * "Got a project idea?" call to action. The button opens a small panel that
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
    <section aria-labelledby="idea-heading" className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 frame p-6 text-center sm:p-8">
      <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-cs-orange/15 text-warn">
        <FaLightbulb className="h-5 w-5" />
      </span>
      <div>
        <h2 id="idea-heading" className="font-display text-xl font-bold text-fg sm:text-2xl">{c.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{c.text}</p>
      </div>

      <div ref={wrapRef} className="relative">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-solid px-5 py-2.5 font-display text-sm font-bold text-white shadow-frame transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <FaEnvelope aria-hidden="true" className="h-3.5 w-3.5" />
          {c.cta}
        </button>

        {/* opens upwards, over the card: below it would run into the footer */}
        {open && (
          <div
            id={panelId}
            role="dialog"
            aria-label={c.cta}
            className="pop-in absolute bottom-full left-1/2 z-20 mb-3 w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2 frame p-3 text-left"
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
        )}
      </div>
    </section>
  )
}
