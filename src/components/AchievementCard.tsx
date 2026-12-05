import { FaExternalLinkAlt, FaTrophy } from 'react-icons/fa'
import type { Achievement, AchievementLevel } from '../data/achievements'
import { useI18n } from '../i18n'

const levelStyle: Record<AchievementLevel, string> = {
  local: 'border-line bg-surface-2 text-muted',
  national: 'border-brand/30 bg-brand/10 text-brand',
  regional: 'border-violet-400/40 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  international: 'border-cs-orange/50 bg-cs-orange/15 text-warn',
}

export function LevelBadge({ level }: { level: AchievementLevel }) {
  const { t } = useI18n()
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${levelStyle[level]}`}>
      {t.achievements.levels[level]}
    </span>
  )
}

export function PendingBadge() {
  const { t } = useI18n()
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-line px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-subtle">
      {t.achievements.pending}
    </span>
  )
}

export function DraftBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-rose-400/60 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300">
      Draft
    </span>
  )
}

/** Year (and month when known) of an achievement date. */
export function achievementDate(date: string, lang: 'fr' | 'en') {
  if (date.length === 4) return date
  const d = new Date(`${date.slice(0, 7)}-15T12:00:00`)
  return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(d)
}

/** Compact card used on the home page. */
export default function AchievementCard({ achievement }: { achievement: Achievement }) {
  const { lang, t } = useI18n()
  const a = achievement

  return (
    <article className="group relative flex h-full flex-col overflow-hidden frame frame-hover">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#04070e] via-[#0b1d33] to-[#00497a]">
        {a.image ? (
          <img
            src={a.image}
            alt=""
            loading="lazy"
            width={800}
            height={450}
            className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span aria-hidden="true" className="flex h-full items-center justify-center">
            <span className="beacon flex h-14 w-14 items-center justify-center rounded-full bg-cs-orange/15 text-cs-orange ring-1 ring-cs-orange/40">
              <FaTrophy className="h-6 w-6" />
            </span>
          </span>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur">
          {achievementDate(a.date, lang)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <LevelBadge level={a.level} />
          {a.pending && <PendingBadge />}
          {a.draft && <DraftBadge />}
        </div>
        <h3 className="font-display font-bold leading-snug text-fg">{a.title[lang]}</h3>
        {a.recipient && <p className="text-xs font-semibold text-brand">{a.recipient[lang]}</p>}
        {a.description && <p className="text-sm leading-relaxed text-muted">{a.description[lang]}</p>}
        {a.url && (
          <a
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-brand hover:underline"
          >
            {t.achievements.proof}
            <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  )
}
