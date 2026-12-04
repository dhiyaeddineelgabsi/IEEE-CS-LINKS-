import { StaticRouter } from 'react-router-dom'
import { prerender } from 'react-dom/static'
import App from './App'
import { SITE_URL } from './lib/siteUrl'
import { pages, routes } from './routes'

// Consumed by scripts/prerender.mjs
export const manifest = { pages, routes, SITE_URL }

async function toString(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader()
  const decoder = new TextDecoder()
  let out = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    out += decoder.decode(value, { stream: true })
  }
  return out + decoder.decode()
}

export async function render(url: string) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
    // Never outline large Suspense boundaries into hidden <div>s: keep the markup inline.
    { progressiveChunkSize: Infinity },
  )
  return toString(prelude)
}
