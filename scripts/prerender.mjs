// Prerenders every route to static HTML (dist/<lang>/<page>/index.html) + sitemap.xml.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = 'dist'
const ssrDir = 'dist-ssr'
const { render, manifest } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const { routes, pages, SITE_URL } = manifest
const template = await readFile(join(dist, 'index.html'), 'utf8')

// Hoistable head tags React emits inline (title/meta/link) are moved into <head>.
// The JSON-LD <script> is NOT hoisted by React, so it stays in the body to keep hydration in sync.
const headRe = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>/g

function build(html, lang) {
  const head = html.match(headRe) ?? []
  const body = html.replace(headRe, '')
  return template
    .replace('<html lang="fr"', `<html lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('</head>', `    ${head.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

let count = 0
for (const route of routes) {
  const lang = route.split('/')[1]
  const html = build(await render(route), lang)
  const file = join(dist, route, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  count++
}

const today = new Date().toISOString().slice(0, 10)
const urls = pages
  .flatMap((p) =>
    ['fr', 'en'].map((lang) => {
      const rest = p === '/' ? '' : p
      return `  <url>
    <loc>${SITE_URL}/${lang}${rest}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_URL}/fr${rest}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en${rest}"/>
  </url>`
    }),
  )
  .join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
)
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${count} pages + sitemap.xml`)
