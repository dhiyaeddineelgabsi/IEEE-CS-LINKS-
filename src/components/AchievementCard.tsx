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

const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']

/** Taped polaroid used on the home page. */
export default function AchievementCard({ achievement, index = 0 }: { achievement: Achievement; index?: number }) {
  const { lang, t } = useI18n()
  const a = achievement

  return (
    <article className={`snapshot tape flex h-full flex-col ${tilts[index % tilts.length]}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0b0b0b]">
        {a.image ? (
          <img src={a.image} alt="" loading="lazy" width={800} height={600} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex h-full items-center justify-center">
            <FaTrophy className="h-10 w-10 text-cs-orange" />
          </span>
        )}
        {a.draft && (
          <span className="absolute right-2 top-2">
            <DraftBadge />
          </span>
        )}
      </div>
      <p className="marker mt-4 text-sm uppercase text-[#c2410c]">
        {t.achievements.levels[a.level]} · {achievementDate(a.date, lang)}
      </p>
      <h3 className="heading-xl mt-1 text-2xl leading-tight">{a.title[lang]}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4a443b]">{a.description[lang]}</p>
      {a.url && (
        <a
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-[#92400e] hover:underline"
        >
          {t.achievements.proof}
          <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
        </a>
      )}
    </article>
  )
}
