import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Lazy pages may not be mounted yet: look for the anchor for up to ~1.5 s.
    let raf = 0
    let tries = 0
    const find = () => {
      const element = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (element) {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
        element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
      } else if (tries++ < 90) {
        raf = requestAnimationFrame(find)
      } else {
        window.scrollTo(0, 0)
      }
    }
    find()
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])

  return null
}
