import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import {
  FaArrowLeft,
  FaBookOpen,
  FaExternalLinkAlt,
  FaFilePdf,
  FaYoutube,
} from 'react-icons/fa'
import type { ResourceKind, Workshop } from '../data/workshops'
import { useI18n } from '../i18n'
import Seo from './Seo'
import SectionTitle from './SectionTitle'

const resourceIcons: Record<ResourceKind, IconType> = {
  pdf: FaFilePdf,
  video: FaYoutube,
  link: FaBookOpen,
}

export default function WorkshopDetail({ workshop }: { workshop: Workshop }) {
  const { lang, t, path } = useI18n()

  return (
    <div className="flex flex-col gap-8">
      <Seo
        title={workshop.title[lang]}
        description={workshop.summary[lang]}
        path={`/workshop/${workshop.id}`}
        image={workshop.image}
      />
      <Link
        to={path('/workshops')}
        className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted shadow-sm transition-all duration-200 hover:border-brand hover:text-brand"
      >
        <FaArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
        {t.workshops.back}
      </Link>

      <div className="rounded-3xl border border-line/80 bg-surface p-7 shadow-[0_10px_35px_rgba(0,98,155,0.12)] sm:p-9">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-surface-2">
            <img src={workshop.image} alt="" className="h-full w-full object-cover" />
          </span>
          <div>
            <span className="inline-flex items-center rounded-full border border-cs-orange/40 bg-cs-orange/10 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-warn">
              {t.workshops.kind}
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight text-fg sm:text-3xl">
              {workshop.title[lang]}
            </h1>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
          {workshop.description[lang]}
        </p>
      </div>

      <section aria-labelledby="resources-heading" className="flex flex-col gap-4">
        <SectionTitle id="resources-heading">{t.workshops.resources}</SectionTitle>

        <ul className="flex flex-col gap-3">
          {workshop.resources.map((item) => {
            const ResourceIcon = resourceIcons[item.kind]
            const isPlaceholder = item.url === '#'
            const title = item.title[lang]

            return (
              <li key={item.url + title}>
                <a
                  href={item.url}
                  target={isPlaceholder ? undefined : '_blank'}
                  rel={isPlaceholder ? undefined : 'noopener noreferrer'}
                  aria-label={isPlaceholder ? `${title} (${t.workshops.soon})` : title}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm transition-all duration-300 hover:border-brand hover:shadow-[0_12px_28px_rgba(0,98,155,0.14)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <ResourceIcon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display font-bold text-fg">{title}</span>
                    <span className="mt-0.5 block text-xs font-medium text-subtle">
                      {item.meta[lang]}
                    </span>
                  </span>
                  <FaExternalLinkAlt
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-subtle/60 transition-colors group-hover:text-brand"
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
