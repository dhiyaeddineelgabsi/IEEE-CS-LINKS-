import { useEffect, useRef, useState } from 'react'
import { projectAward } from '../data/achievements'
import { projects } from '../data/projects'
import AwardPill from './AwardPill'
import { useI18n } from '../i18n'
import ClickCursor from './ClickCursor'
import HoverLabel from './HoverLabel'
import ProjectFolder from './ProjectFolder'

const face =
  'absolute inset-x-0 aspect-[2/1] overflow-hidden rounded-sm bg-[#04070e] [backface-visibility:hidden]'

/**
 * Projects as a shelf of slabs seen in real perspective: each slab is a
 * coloured spine (name + tagline) facing the viewer, with its cover lying flat
 * behind it. The vanishing point follows the middle of the screen, so slabs
 * above eye level show their underside, slabs below show their top, and the one
 * at eye level is seen edge-on, like a stack of records. Each slab has both
 * faces; the browser only draws the one turned towards the viewer.
 */
export default function ProjectStack() {
  const { t, lang } = useI18n()
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState<{ index: number; origin: HTMLElement } | null>(null)
  // the clicking cursor on the first slab stays until a project has been opened once
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    const list = listRef.current
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const box = list.getBoundingClientRect()
      const vh = window.innerHeight
      const slot = list.firstElementChild as HTMLElement | null
      const spine = list.querySelector<HTMLElement>('[data-spine]')
      if (slot && spine) {
        // a cover of depth d seen y px from eye level spans y*d/(p+d): keep the
        // furthest one on screen (y = vh/2) inside the gap to the next spine
        const d = box.width / 2
        const gap = slot.offsetHeight - spine.offsetHeight
        list.style.perspective = `${Math.max(box.width * 0.8, d * ((vh / 2 / gap) * 1.1 - 1))}px`
      }
      list.style.perspectiveOrigin = `50% ${vh / 2 - box.top}px`
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="@container mx-auto w-full max-w-2xl">
      <ul ref={listRef} className="[perspective:80cqw]">
        {projects.map((project, index) => {
          const award = projectAward(project.id)
          return (
          <li key={project.id} className="relative flex h-[calc(2.5rem+26cqw)] items-center [transform-style:preserve-3d]">
            <button
              type="button"
              aria-haspopup="dialog"
              data-sound="open" onClick={(e) => {
                setOpen({ index, origin: e.currentTarget })
                setOpened(true)
              }}
              className="group relative block w-full cursor-pointer rounded-sm text-left [transform-style:preserve-3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {/* top face: seen when the slab is below eye level */}
              <span aria-hidden="true" className={`${face} bottom-full origin-bottom [transform:rotateX(90deg)]`}>
                <img src={project.image} alt="" loading="lazy" width={1000} height={500} className="h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/30 to-black/0" />
              </span>
              {/* underside: seen when the slab is above eye level */}
              <span aria-hidden="true" className={`${face} top-full origin-top [transform:rotateX(-90deg)]`}>
                <img src={project.image} alt="" loading="lazy" width={1000} height={500} className="h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/15" />
              </span>
              {/* spine: the slab's front edge, carrying the label */}
              <span
                data-spine
                className="relative flex h-10 items-center justify-center gap-2 truncate rounded-sm px-4 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-2px_0_rgba(0,0,0,0.25)] transition-[filter] group-hover:brightness-110 sm:text-base"
                style={{ backgroundColor: project.color }}
              >
                {award?.award && <AwardPill label={award.award[lang]} />}
                <span className="font-display font-bold">{project.name}</span>
                <span className="truncate opacity-85">{project.tagline[lang]}</span>
              </span>
              <HoverLabel label={t.hints.clickToOpen} />
              {/* "click me": a cursor gliding onto the first slab and clicking, in a loop */}
              {index === 0 && !opened && (
                <ClickCursor className="right-[14%] top-1/2 [transform:translateZ(2px)]" />
              )}
            </button>
          </li>
          )
        })}
      </ul>
      {open && (
        <ProjectFolder
          key={projects[open.index].id}
          project={projects[open.index]}
          index={open.index}
          total={projects.length}
          origin={open.origin}
          onClosed={() => setOpen(null)}
        />
      )}
    </div>
  )
}
