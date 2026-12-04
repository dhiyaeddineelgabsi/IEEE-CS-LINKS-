/** Canonical origin of the deployed site (override with VITE_SITE_URL). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://ieee-cs-links.vercel.app').replace(/\/$/, '')
