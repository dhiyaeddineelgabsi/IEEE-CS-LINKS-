import { Link } from 'react-router-dom'
import type { Workshop } from '../data/workshops'
import { useI18n } from '../i18n'

export default function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const { lang, path } = useI18n()

  return (
    <Link
      to={path(`/workshop/${workshop.id}`)}
      className="group flex h-full flex-col gap-4 frame frame-hover p-5"
    >
      <span className="block h-28 w-full overflow-hidden rounded-xl bg-surface-2">
        <img
          src={workshop.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </span>

      <span className="flex-1">
        <span className="block font-display font-bold text-fg">
          {workshop.title[lang]}
        </span>
        {workshop.tag && (
          <span className="mt-0.5 block text-xs font-medium tracking-wide text-subtle">
            {workshop.tag[lang]}
          </span>
        )}
        <span className="mt-2 block text-sm leading-relaxed text-muted">
          {workshop.summary[lang]}
        </span>
      </span>
    </Link>
  )
}
