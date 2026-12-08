import { Link } from 'react-router-dom'
import { FaArrowRight, FaRocket } from 'react-icons/fa'
import { projectAward } from '../data/achievements'
import { projects } from '../data/projects'
import AwardPill from './AwardPill'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

/** Bento grid: the first project is featured large, the next ones stack beside it, then an invitation card. */
export default function ProjectsPreview() {
  const { lang, t, path } = useI18n()
  const [featured, ...others] = projects
  if (!featured) return null
  const featuredAward = projectAward(featured.id)?.award

  return (
    <section aria-labelledby="projects-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="projects-heading" action={{ to: path('/projects'), label: t.projects.cta }}>
        {t.projects.title}
      </SectionTitle>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2 lg:gap-5">
        <li className="md:col-span-2 md:row-span-2">
          <Link
            to={path(`/projects#${featured.id}`)}
            className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-2xl border border-line bg-[#04070e] shadow-frame frame-hover"
          >
            <img
              src={featured.image}
              alt=""
              loading="lazy"
              width={1000}
              height={470}
              className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#04070e] via-[#04070e]/70 to-transparent" />
            <span className="relative flex flex-col gap-2 p-6 sm:p-8">
              <span className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cs-orange">{t.projects.featured}</span>
                {featuredAward && <AwardPill label={featuredAward[lang]} />}
              </span>
              <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">{featured.name}</span>
              <span className="max-w-md text-sm text-white/80 sm:text-base">{featured.tagline[lang]}</span>
              <span className="mt-2 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
                    {tag}
                  </span>
                ))}
              </span>
            </span>
          </Link>
        </li>

        {others.slice(0, 1).map((project) => {
          const award = projectAward(project.id)?.award
          return (
          <li key={project.id}>
            <Link
              to={path(`/projects#${project.id}`)}
              className="group flex h-full flex-col overflow-hidden frame frame-hover"
            >
              <span className="relative">
                <img src={project.image} alt="" loading="lazy" width={1000} height={470} className="aspect-[2/1] w-full object-cover" />
                {award && <AwardPill label={award[lang]} className="absolute left-3 top-3" />}
              </span>
              <span className="flex flex-1 flex-col gap-1 p-4">
                <span className="font-display font-bold text-fg">{project.name}</span>
                <span className="text-sm text-muted">{project.tagline[lang]}</span>
              </span>
            </Link>
          </li>
          )
        })}

        <li>
          <Link
            to={path('/projects')}
            className="group relative flex h-full flex-col justify-between gap-4 overflow-hidden frame-hover rounded-2xl border border-dashed border-cs-orange/50 bg-cs-orange/[0.06] p-5"
          >
            <span aria-hidden="true" className="beacon flex h-11 w-11 items-center justify-center rounded-full bg-cs-orange/15 text-warn">
              <FaRocket className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            <span>
              <span className="block font-display font-bold text-fg">{t.projects.nextTitle}</span>
              <span className="mt-1 block text-sm text-muted">{t.projects.nextText}</span>
            </span>
            <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand">
              {t.projects.cta}
              <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  )
}
