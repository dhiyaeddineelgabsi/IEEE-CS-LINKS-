import Seo from '../components/Seo'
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

      <ul className="flex flex-col gap-6">
        {projects.map((project) => (
          <li
            key={project.id}
            className="grid gap-6 overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-sm md:grid-cols-2 md:items-center md:p-7"
          >
            <img
              src={project.image}
              alt=""
              loading="lazy"
              width={1000}
              height={470}
              className="w-full rounded-2xl border border-line object-cover"
            />
            <div>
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
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
