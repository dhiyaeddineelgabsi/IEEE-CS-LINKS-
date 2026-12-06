import { FaMoon, FaSun } from 'react-icons/fa'
import { useTheme } from '../hooks/useTheme'
import { useI18n } from '../i18n'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()
  const isDark = theme === 'dark'
  const Icon = isDark ? FaSun : FaMoon

  return (
    <button
      type="button"
      data-sound="toggle" onClick={toggle}
      aria-label={isDark ? t.nav.themeToLight : t.nav.themeToDark}
      className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </button>
  )
}
