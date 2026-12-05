import Seo from '../components/Seo'
import ProjectStack from '../components/ProjectStack'
import ProjectIdea from '../components/ProjectIdea'
import { useI18n } from '../i18n'

export default function Projects() {
  const { t } = useI18n()

  return (
    <div className="flex flex-col gap-8">
      <Seo title={t.projects.title} description={t.meta.pages.projects} path="/projects" />
      <header className="flex flex-col items-center text-center">
        <h1 className="font-display text-3xl font-extrabold text-fg sm:text-4xl">{t.projects.title}</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t.projects.intro}</p>
      </header>

      <ProjectStack />

      <ProjectIdea />
    </div>
  )
}
