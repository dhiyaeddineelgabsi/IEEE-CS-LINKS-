import { I18nContext, dictionaries, type I18n, type Lang } from './core'

export default function I18nProvider({
  lang,
  children,
}: {
  lang: Lang
  children: React.ReactNode
}) {
  const value: I18n = {
    lang,
    t: dictionaries[lang],
    path: (to) => `/${lang}${to === '/' ? '' : to}`,
  }
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
