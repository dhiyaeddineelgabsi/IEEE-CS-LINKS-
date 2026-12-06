import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    /** Draft content (placeholders waiting for real data) is shown everywhere except Vercel production. */
    __SHOW_DRAFTS__: JSON.stringify(process.env.VERCEL_ENV !== 'production'),
  },
  server: {
    // Build output is not source: watching it makes the dev server crash (EBUSY on Windows) during a build
    watch: { ignored: ['**/dist/**', '**/dist-ssr/**'] },
  },
})
