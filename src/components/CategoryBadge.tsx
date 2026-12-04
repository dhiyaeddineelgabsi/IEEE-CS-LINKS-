import type { EventCategory } from '../data/events'
import { useI18n } from '../i18n'

const styles: Record<EventCategory, string> = {
  flagship: 'border-cs-orange/50 bg-cs-orange/15 text-warn',
  competition: 'border-rose-400/40 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  bootcamp: 'border-violet-400/40 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  workshop: 'border-brand/30 bg-brand/10 text-brand',
  collaboration: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  outreach: 'border-sky-400/40 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  external: 'border-line bg-surface-2 text-muted',
}

export default function CategoryBadge({ category }: { category: EventCategory }) {
  const { t } = useI18n()
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${styles[category]}`}
    >
      {t.events.categories[category]}
    </span>
  )
}
