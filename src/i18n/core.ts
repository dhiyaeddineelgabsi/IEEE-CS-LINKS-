import { createContext, useContext } from 'react'
import fr, { type Dictionary } from './fr'
import en from './en'

export type Lang = 'fr' | 'en'
export type Localized = Record<Lang, string>

export const dictionaries: Record<Lang, Dictionary> = { fr, en }

export function isLang(value: string | null | undefined): value is Lang {
  return value === 'fr' || value === 'en'
}

export function detectLang(): Lang {
  try {
    const stored = localStorage.getItem('lang')
    if (isLang(stored)) return stored
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export interface I18n {
  lang: Lang
  t: Dictionary
  /** Prefixes an app path with the current language, e.g. `/workshops` → `/fr/workshops`. */
  path: (to: string) => string
}

export const I18nContext = createContext<I18n | null>(null)

export function useI18n(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
