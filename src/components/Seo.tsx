import { useI18n } from '../i18n'
import { SITE_URL } from '../lib/siteUrl'

type Props = {
  /** Page title (without the site suffix). Omit for the home page. */
  title?: string
  description?: string
  /** Language-less path of the page, e.g. `/events/techx-2026`. */
  path?: string
  image?: string
  noindex?: boolean
  type?: 'website' | 'article'
  jsonLd?: object
}

const clip = (text: string, max = 160) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

const abs = (p: string) => (p.startsWith('http') ? p : `${SITE_URL}${p}`)

/** Per-page head tags (React 19 hoists these into <head>, also when prerendering). */
export default function Seo({ title, description, path = '/', image = '/og-image.png', noindex, type = 'website', jsonLd }: Props) {
  const { t, lang } = useI18n()
  const fullTitle = title ? `${title} | IEEE CS ENIT` : t.meta.title
  const desc = clip(description ?? t.meta.description)
  const rest = path === '/' ? '' : path
  const url = `${SITE_URL}/${lang}${rest}`
  const other = lang === 'fr' ? 'en' : 'fr'

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <>
          <link rel="canonical" href={url} />
          <link rel="alternate" hrefLang="fr" href={`${SITE_URL}/fr${rest}`} />
          <link rel="alternate" hrefLang="en" href={`${SITE_URL}/en${rest}`} />
          <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/en${rest}`} />
        </>
      )}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="IEEE CS ENIT" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={abs(image)} />
      <meta property="og:locale" content={lang === 'fr' ? 'fr_TN' : 'en_US'} />
      <meta property="og:locale:alternate" content={other === 'fr' ? 'fr_TN' : 'en_US'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={abs(image)} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </>
  )
}
