import { FaExternalLinkAlt, FaGithub, FaRegFileAlt } from 'react-icons/fa'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import ProjectStack from '../components/ProjectStack'
import { projects } from '../data/projects'
import { useI18n } from '../i18n'

export default function Projects() {
  const { lang, t } = useI18n()

  return (
    <div className="flex flex-col gap-8">
      <Seo title={t.projects.title} description={t.meta.pages.projects} path="/projects" />
      <header className="flex flex-col items-center text-center">
        <h1 className="font-display text-3xl font-extrabold text-fg sm:text-4xl">{t.projects.title}</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t.projects.intro}</p>
      </header>

      <ProjectStack />

      <ul className="flex flex-col gap-6">
        {projects.map((project, i) => (
          <Reveal
            as="li"
            key={project.id}
            id={project.id}
            className="group scroll-mt-28 grid gap-6 overflow-hidden frame frame-hover p-5 md:grid-cols-2 md:items-center md:p-7"
          >
            <div className={`overflow-hidden rounded-2xl border border-line ${i % 2 === 1 ? 'md:order-2' : ''}`}>
              <img
                src={project.image}
                alt=""
                loading="lazy"
                width={1000}
                height={470}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div>
              {(project.status || project.year) && (
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-subtle">
                  {project.status && (
                    <span className="inline-flex items-center gap-1.5 text-brand">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${project.status === 'active' ? 'beacon bg-cs-orange' : 'bg-brand'}`} />
                      {t.projects.status[project.status]}
                    </span>
                  )}
                  {project.year && <span>{project.year}</span>}
                </p>
              )}
              <h2 className="font-display text-2xl font-extrabold text-fg">{project.name}</h2>
              <p className="mt-1 text-sm font-semibold text-brand">{project.tagline[lang]}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.description[lang]}</p>
              <h3 className="mt-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-subtle">
                {t.projects.impact}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{project.impact[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
              {(project.github || project.demo || project.slides) && (
                <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">
                      <FaGithub aria-hidden="true" className="h-4 w-4" />
                      {t.projects.code}
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">
                      <FaExternalLinkAlt aria-hidden="true" className="h-3.5 w-3.5" />
                      {t.projects.demo}
                    </a>
                  )}
                  {project.slides && (
                    <a href={project.slides} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">
                      <FaRegFileAlt aria-hidden="true" className="h-3.5 w-3.5" />
                      {t.projects.slides}
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
