import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaGithub, FaGlobe, FaPlay, FaRegFileAlt, FaTimes, FaTrophy } from 'react-icons/fa'
import { projectAward } from '../data/achievements'
import type { Project } from '../data/projects'
import { useI18n } from '../i18n'

const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)'
/** A dark folder grey tinted with the project's colour. */
const tint = (color: string, share: number, base: string) => `color-mix(in srgb, ${color} ${share}%, ${base})`

/** Transform taking the folder back onto the slab it came from, lying flat. */
function slabPose(folder: HTMLElement | null, origin: HTMLElement | null) {
  if (!folder || !origin) return 'scale(0.9)'
  const to = folder.getBoundingClientRect()
  const from = origin.getBoundingClientRect()
  const dx = from.left + from.width / 2 - (to.left + to.width / 2)
  const dy = from.top + from.height / 2 - (to.top + to.height / 2)
  return `translate(${dx}px, ${dy}px) perspective(1400px) rotateX(78deg) scale(${from.width / to.width})`
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface Props {
  project: Project
  index: number
  total: number
  /** The slab the folder unfolds from (and folds back into). */
  origin: HTMLElement | null
  onClosed: () => void
}

/**
 * A project opened as a dark folder: the back sheet with its tab, the cover
 * sticking out like a document, and the front pocket carrying the details.
 * It unfolds from the slab that was clicked: the flat slab tilts up to face
 * the viewer while it grows into the folder, then the cover slides up.
 */
export default function ProjectFolder({ project, index, total, origin, onClosed }: Props) {
  const { lang, t, path } = useI18n()
  const award = projectAward(project.id)
  const BACK = tint(project.color, 55, '#2a2c31')
  const FRONT = tint(project.color, 32, '#1f2125')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const folderRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const closing = useRef(false)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    if (!still()) {
      sceneRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' })
      folderRef.current?.animate([{ transform: slabPose(folderRef.current, origin), opacity: 0.4 }, { transform: 'none', opacity: 1 }], {
        duration: 700,
        easing: EASE,
      })
      paperRef.current?.animate([{ transform: 'translateY(55%)' }, { transform: 'none' }], {
        duration: 650,
        delay: 420,
        easing: EASE,
        fill: 'backwards',
      })
      contentRef.current?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
        duration: 450,
        delay: 380,
        easing: EASE,
        fill: 'backwards',
      })
    }
    return () => {
      root.style.overflow = overflow
    }
  }, [origin])

  const close = () => {
    if (closing.current) return
    closing.current = true
    let finished = false
    const done = () => {
      if (finished) return
      finished = true
      dialogRef.current?.close()
      onClosed()
      origin?.focus({ preventScroll: true })
    }
    if (still()) return done()
    paperRef.current?.animate([{ transform: 'none' }, { transform: 'translateY(55%)' }], { duration: 250, easing: 'ease-in', fill: 'forwards' })
    sceneRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 150, easing: 'ease-in', fill: 'forwards' })
    const fold = folderRef.current?.animate([{ transform: 'none', opacity: 1 }, { transform: slabPose(folderRef.current, origin), opacity: 0.3 }], {
      duration: 520,
      delay: 120,
      easing: 'cubic-bezier(0.5, 0, 0.75, 0)',
      fill: 'forwards',
    })
    if (fold) fold.onfinish = done
    // also when animations are not running (background tab)
    window.setTimeout(done, 800)
  }

  const links = [
    project.github && { href: project.github, label: t.projects.code, Icon: FaGithub },
    project.website && { href: project.website, label: t.projects.website, Icon: FaGlobe },
    project.demo && { href: project.demo, label: t.projects.demo, Icon: FaPlay },
    project.slides && { href: project.slides, label: t.projects.slides, Icon: FaRegFileAlt },
  ].filter((l) => !!l)

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`folder-${project.id}`}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-x-hidden bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      <div
        ref={sceneRef}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="flex min-h-full items-center justify-center bg-[#07080a]/95 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:72px_72px] px-4 py-16 backdrop-blur-sm sm:px-8"
      >
        <button
          type="button"
          data-sound="close" onClick={close}
          aria-label={t.projects.close}
          className="fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:right-8 sm:top-8"
        >
          <FaTimes aria-hidden="true" className="h-4 w-4" />
        </button>

        <div ref={folderRef} className="relative w-full max-w-3xl pt-10 [transform-origin:50%_50%]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 inset-y-0 rounded-full opacity-35 blur-3xl"
            style={{ background: project.color }}
          />
          {/* back sheet + its tab (top right) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 top-10 rounded-2xl rounded-tr-none shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4),0_50px_90px_-30px_rgba(0,0,0,0.9)]"
            style={{ background: `linear-gradient(to bottom, ${BACK}, ${tint(project.color, 30, '#141518')} 55%)` }}
          />
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 h-10 w-[34%] rounded-t-2xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4)]"
            style={{ background: BACK }}
          >
            <span className="absolute right-4 top-3.5 h-0 w-0 border-x-[6px] border-b-[10px] border-x-transparent" style={{ borderBottomColor: tint(project.color, 35, '#ffffff') }} />
          </div>
          <span
            aria-hidden="true"
            className="absolute right-[34%] top-6 h-4 w-4"
            style={{ background: `radial-gradient(circle at 0 0, transparent 1rem, ${BACK} 1rem)` }}
          />
          <FaArrowRight aria-hidden="true" className="absolute left-5 top-14 h-3 w-3 rotate-45 text-white/45" />

          {/* the cover, like a document in the folder */}
          <div
            ref={paperRef}
            aria-hidden="true"
            className="absolute inset-x-[5%] top-[4.25rem] aspect-[2/1] overflow-hidden rounded-lg border border-white/10 bg-[#04070e] shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
          >
            <img src={project.image} alt="" width={1000} height={500} className="h-full w-full object-cover" />
          </div>

          {/* front pocket + its tab (from a third to the right) */}
          <div
            className="relative mx-[1.2%] mt-[clamp(5.5rem,16vw,8.5rem)] rounded-b-2xl rounded-tl-2xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.22),0_-12px_40px_-10px_rgba(0,0,0,0.6)]"
            style={{ background: `linear-gradient(to bottom, ${FRONT}, ${tint(project.color, 16, '#111214')})` }}
          >
            <div
              aria-hidden="true"
              className="absolute bottom-full right-0 h-8 w-[68%] rounded-t-2xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.22)]"
              style={{ background: FRONT }}
            />
            <span
              aria-hidden="true"
              className="absolute -top-4 right-[68%] h-4 w-4"
              style={{ background: `radial-gradient(circle at 0 0, transparent 1rem, ${FRONT} 1rem)` }}
            />

            <div ref={contentRef} className="relative flex flex-col gap-5 p-6 sm:p-10">
              <p className="text-xs text-white/60 sm:text-sm">{project.tags.join('  |  ')}</p>
              <div>
                <h2 id={`folder-${project.id}`} className="font-display text-4xl font-extrabold leading-none tracking-tight text-white/90 sm:text-6xl">
                  {project.name}
                </h2>
                <p className="mt-3 text-sm font-medium sm:text-base" style={{ color: `color-mix(in srgb, ${project.color} 45%, white)` }}>
                  {project.tagline[lang]}
                </p>
              </div>
              {award?.award && (
                <div className="flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-cs-orange/40 bg-cs-orange/10 px-4 py-3 shadow-[0_0_40px_-12px_rgba(250,164,26,0.6)]">
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cs-orange text-[#3a2500]">
                    <FaTrophy className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-extrabold text-[#ffc861]">{award.award[lang]}</span>
                    <span className="block text-xs text-white/70 sm:text-sm">{award.title[lang]}</span>
                  </span>
                  <Link
                    to={path('/achievements')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ffc861] hover:underline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {t.projects.seeAward}
                    <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                </div>
              )}
              <p className="max-w-2xl text-sm leading-relaxed text-white/70">{project.description[lang]}</p>
              <div className="max-w-2xl border-l-2 pl-4" style={{ borderColor: project.color }}>
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/45">{t.projects.impact}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{project.impact[lang]}</p>
              </div>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {links.map(({ href, label, Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      {label}
                    </a>
                  ))}
                </div>
                <span className="font-mono text-xs text-white/45">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
