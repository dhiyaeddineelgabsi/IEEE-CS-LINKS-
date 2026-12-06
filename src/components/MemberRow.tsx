import { useState } from 'react'
import { FaGithub, FaLinkedinIn, FaSyncAlt } from 'react-icons/fa'
import type { TeamMember } from '../data/team'
import { useI18n } from '../i18n'
import { StarDoodle } from './Doodles'

/** True when the member has a fun side to show (drafts show a placeholder outside production; never the advisor). */
export const hasFunSide = (m: TeamMember) => !['advisor', 'contributor'].includes(m.roleKey) && (Boolean(m.nickname) || __SHOW_DRAFTS__)

/** Double-sided card: professional front (photo + role), fun back (nickname). */
export function FlipCard({ member, className = '' }: { member: TeamMember; className?: string }) {
  const { t, lang } = useI18n()
  const [flipped, setFlipped] = useState(false)
  const fun = hasFunSide(member)

  const front = (
    <span className="badge-face absolute inset-0 overflow-hidden rounded-2xl border-4 border-surface bg-surface shadow-xl">
      <img src={member.photo} alt="" loading="lazy" width={320} height={320} className="h-full w-full object-cover object-top" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-10 text-left">
        <span className="block font-display text-sm font-extrabold text-white">{member.role[lang]}</span>
      </span>
      {fun && (
        <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur">
          <FaSyncAlt aria-hidden="true" className="h-3 w-3" />
        </span>
      )}
    </span>
  )

  if (!fun) return <span className={`relative block aspect-[4/5] ${className}`}>{front}</span>

  return (
    <button
      type="button"
      data-sound="flip" onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${t.team.funFlip} ${member.name}`}
      className={`flip-hover relative block aspect-[4/5] [perspective:1000px] ${className}`}
    >
      <span
        data-flipped={flipped}
        className="badge-flip absolute inset-0 block"
      >
        {front}
        {member.funPhoto ? (
          <span className="badge-face badge-back absolute inset-0 overflow-hidden rounded-2xl border-4 border-cs-orange bg-surface shadow-xl">
            <img src={member.funPhoto} alt="" loading="lazy" width={640} height={640} className="h-full w-full object-cover object-top" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-12 text-left">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-cs-orange">{t.team.aka}</span>
              <span className="block font-display text-lg font-extrabold leading-tight text-white">{member.nickname ?? t.team.nicknameSoon}</span>
            </span>
          </span>
        ) : (
        <span className="badge-face badge-back absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-4 border-surface bg-gradient-to-br from-cs-orange to-[#e07b00] p-4 text-center text-slate-900 shadow-xl">
          <StarDoodle className="absolute -left-4 -top-4 h-16 w-16 -rotate-12 text-white/50" />
          <img src={member.photo} alt="" loading="lazy" width={320} height={320} className="h-14 w-14 rounded-full border-2 border-white object-cover object-top" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-slate-900/70">{t.team.aka}</span>
          <span className="font-display text-2xl font-extrabold leading-tight">{member.nickname ?? t.team.nicknameSoon}</span>
        </span>
        )}
      </span>
    </button>
  )
}

function Social({ href, label, Icon }: { href?: string; label: string; Icon: typeof FaGithub }) {
  if (!href) {
    if (!__SHOW_DRAFTS__) return null
    return (
      <span title={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-line text-subtle">
        <Icon aria-hidden="true" className="h-4 w-4" />
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-solid text-white transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </a>
  )
}

/**
 * One member as a wide band: the name set in huge type over a faded photo, the
 * double-sided card overlapping the band, and a mini profile card with links.
 * Rows alternate sides.
 */
export default function MemberRow({ member, index }: { member: TeamMember; index: number }) {
  const { t, lang } = useI18n()
  const right = index % 2 === 1
  const [first, ...rest] = member.name.split(' ')

  return (
    <article
      className={`relative flex flex-col items-center gap-5 sm:flex-row sm:gap-0 ${right ? 'sm:flex-row-reverse' : ''}`}
    >
      <FlipCard member={member} className={`z-10 w-44 shrink-0 sm:w-52 ${right ? 'rotate-2 sm:-ml-10' : '-rotate-2 sm:-mr-10'}`} />

      <div className="relative w-full overflow-hidden frame">
        <img
          src={member.photo}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={320}
          height={320}
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-[0.12] blur-sm"
        />
        <span aria-hidden="true" className={`absolute inset-y-0 w-1.5 bg-gradient-to-b from-brand-solid to-cs-orange ${right ? 'right-0' : 'left-0'}`} />
        <div
          className={`relative flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between ${
            right ? 'sm:pr-16 lg:flex-row-reverse' : 'sm:pl-16'
          }`}
        >
          <h3 className={`font-display font-extrabold uppercase leading-[0.9] tracking-tight ${right ? 'lg:text-right' : ''}`}>
            <span className="block text-4xl text-brand sm:text-6xl">{first}</span>
            <span className="block text-xl text-fg sm:text-3xl">{rest.join(' ')}</span>
          </h3>

          <div className="w-full max-w-xs rounded-2xl border border-line bg-page/80 p-4 shadow-lg backdrop-blur">
            <div className="flex items-center gap-3">
              <img src={member.photo} alt="" loading="lazy" width={320} height={320} className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-brand/40" />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-extrabold text-fg">{member.name}</p>
                <p className="text-xs font-semibold text-warn">{member.role[lang]}</p>
              </div>
            </div>
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
              {member.bio ? member.bio[lang] : t.team.roles[member.roleKey]}
            </p>
            <div className="mt-3 flex items-center gap-2">
              {(member.github || !['advisor', 'contributor'].includes(member.roleKey)) && <Social href={member.github} label="GitHub" Icon={FaGithub} />}
              <Social href={member.linkedin} label="LinkedIn" Icon={FaLinkedinIn} />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
