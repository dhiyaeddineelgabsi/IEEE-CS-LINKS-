import { FaTrophy } from 'react-icons/fa'

/** Gold "trophy + distinction" pill marking a project that won an award. */
export default function AwardPill({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cs-orange px-2.5 py-0.5 text-xs font-bold text-[#3a2500] ring-1 ring-white/70 shadow-[0_0_18px_rgba(250,164,26,0.45)] ${className}`}
    >
      <FaTrophy aria-hidden="true" className="h-3 w-3" />
      {label}
    </span>
  )
}
