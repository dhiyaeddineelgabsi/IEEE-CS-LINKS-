/** Small hand-drawn style decorations (original shapes) for the team page. */

type P = { className?: string }

export function StarDoodle({ className = '' }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <path
        d="M50 8 L61 38 L93 39 L67 58 L77 90 L50 71 L23 90 L33 58 L7 39 L39 38 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function FlowerDoodle({ className = '' }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <ellipse key={r} cx="50" cy="26" rx="11" ry="22" fill="currentColor" transform={`rotate(${r} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="9" fill="var(--page)" />
    </svg>
  )
}

export function ArrowDoodle({ className = '' }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 80" className={className}>
      <path
        d="M8 18 C 30 70, 70 70, 64 40 C 60 22, 40 30, 52 48 C 64 64, 92 62, 110 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M96 40 L111 43 L104 57" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WavesDoodle({ className = '' }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((col) => (
          <path
            key={`${row}-${col}`}
            d={`M${col * 34 - 4} ${row * 26 + 26} a 17 17 0 0 1 34 0`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
        )),
      )}
    </svg>
  )
}
