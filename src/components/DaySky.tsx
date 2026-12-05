/**
 * Daylight background for the light theme, the counterpart of the dark theme's
 * Starfield: a soft sky gradient (pale blue at the top, warm paper at the bottom)
 * with slow-drifting blooms of IEEE blue and CS orange. Pure CSS, fixed behind the
 * page, hidden in dark mode; the drift stops for reduced-motion users.
 */
export default function DaySky() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden dark:hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#e3eff9_0%,#f1f6fb_32%,#f8f8f6_70%,#fbf5ea_100%)]" />
      <div className="day-bloom absolute -left-[10%] -top-[15%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(0,98,155,0.16),transparent_65%)]" />
      <div className="day-bloom day-bloom-2 absolute -right-[15%] top-[30%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(250,164,26,0.14),transparent_65%)]" />
      <div className="day-bloom day-bloom-3 absolute -bottom-[25%] left-[20%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(77,180,239,0.13),transparent_65%)]" />
      {/* a faint horizon line of light */}
      <div className="absolute inset-x-0 top-[38%] h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-70" />
    </div>
  )
}
