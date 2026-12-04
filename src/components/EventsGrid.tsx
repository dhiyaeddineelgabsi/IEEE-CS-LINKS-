import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { events } from '../data/links'
import type { SocialPlatform } from '../data/links'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

const icons: Record<SocialPlatform, typeof FaInstagram> = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
}

export default function EventsGrid() {
  const { t } = useI18n()
  if (events.length === 0) return null

  return (
    <section aria-labelledby="events-heading" className="flex flex-col gap-5">
      <SectionTitle id="events-heading">{t.home.events}</SectionTitle>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <li
            key={event.name}
            className="rounded-2xl border border-line bg-surface p-4 shadow-sm transition-all duration-300 hover:border-brand hover:shadow-[0_12px_28px_rgba(0,98,155,0.14)]"
          >
            <p className="font-display font-bold text-fg">{event.name}</p>
            {event.year && (
              <p className="mt-0.5 text-xs font-medium tracking-wide text-subtle">{event.year}</p>
            )}
            <div className="mt-3 flex gap-2">
              {event.socials.map((social) => {
                const Icon = icons[social.platform]
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${event.name} — ${social.platform}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-subtle transition-all duration-200 hover:border-brand hover:bg-brand-solid hover:text-white"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
