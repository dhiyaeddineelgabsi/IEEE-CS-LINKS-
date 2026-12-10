import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource-variable/inter'
import '@fontsource-variable/montserrat'
import '@fontsource/allura/latin-400.css'
import '@fontsource-variable/caveat'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    {/* Visit counts (Vercel Web Analytics: no cookies). Client only: it renders nothing, so
        it is not part of the prerendered HTML; route changes are tracked through the history API. */}
    <Analytics />
  </StrictMode>
)

// Prerendered pages are hydrated; the SPA fallback (index.html) is rendered from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
