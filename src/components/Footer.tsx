import { useI18n } from '../i18n'
import ThemedImage from './ThemedImage'

const linkClass =
  'text-brand transition-colors hover:text-brand-strong hover:underline'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="relative border-t border-line bg-surface/70 backdrop-blur">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-9 text-center lg:max-w-5xl">
        <ThemedImage
          light="/enit-branch.png"
          dark="/enit-branch-white.png"
          alt={t.footer.branchAlt}
          className="h-auto w-44 opacity-90"
        />

        <p className="text-sm text-subtle">{t.chapter.affiliation}</p>

        <nav className="flex items-center gap-5 text-xs font-semibold uppercase tracking-wider">
          <a href="https://www.computer.org/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            {t.footer.ieeeCs}
          </a>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line" />
          <a href="https://www.ieee.org/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            IEEE.org
          </a>
        </nav>

        <p className="text-xs text-subtle">
          © {new Date().getFullYear()} {t.chapter.name} {t.chapter.chapter} · {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
