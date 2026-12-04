import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { projects } from '../data/projects'
import { useI18n } from '../i18n'
import SectionTitle from './SectionTitle'

export default function ProjectsPreview() {
  const { lang, t, path } = useI18n()

  return (
    <section aria-labelledby="projects-heading" className="flex flex-col gap-4 lg:gap-5">
      <SectionTitle id="projects-heading">{t.projects.title}</SectionTitle>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {projects.map((project) => (
          <li key={project.id} className="h-full">
            <Link
              to={path('/projects')}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand"
            >
              <img
                src={project.image}
                alt=""
                loading="lazy"
                width={1000}
                height={470}
                className="aspect-[2/1] w-full object-cover"
              />
              <span className="flex flex-1 flex-col gap-1 p-4">
                <span className="font-display font-bold text-fg">{project.name}</span>
                <span className="text-sm text-muted">{project.tagline[lang]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to={path('/projects')}
        className="group mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-bold text-brand shadow-sm transition-all duration-200 hover:border-brand"
      >
        {t.projects.cta}
        <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </section>
  )
}
