import { lazy, Suspense, useEffect } from 'react'
import {
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Starfield from './components/Starfield'
import DaySky from './components/DaySky'
const WorkshopDetail = lazy(() => import('./components/WorkshopDetail'))
import Home from './pages/Home'
import NotFound from './pages/NotFound'
const Workshops = lazy(() => import('./pages/Workshops'))
const Events = lazy(() => import('./pages/Events'))
const EventsArchive = lazy(() => import('./pages/EventsArchive'))
const EventDetail = lazy(() => import('./pages/EventDetail'))
const Team = lazy(() => import('./pages/Team'))
const Projects = lazy(() => import('./pages/Projects'))
const Achievements = lazy(() => import('./pages/Achievements'))
import { workshops } from './data/workshops'
import { I18nProvider, detectLang, isLang, useI18n } from './i18n'

function WorkshopRoute() {
  const { id } = useParams()
  const { path } = useI18n()
  const workshop = workshops.find((w) => w.id === id)

  if (!workshop) return <Navigate to={path('/workshops')} replace />
  return <WorkshopDetail workshop={workshop} />
}

function Shell() {
  const { lang, t } = useI18n()
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    // overflow-x-clip: full-bleed bands and glows may spill past the screen edge; `html { overflow-x: clip }`
    // alone is not honoured by mobile browsers, which then widen the layout viewport (and the fixed header).
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-brand-solid px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.nav.skip}
      </a>

      <Starfield />
      <DaySky />
      <div aria-hidden="true" className="matrix-bg fixed inset-0" />
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-solid/10 to-transparent dark:from-[#faa41a]/[0.06]"
      />

      <ScrollToTop />
      <ScrollProgress />
      <Navbar />

      <main
        id="main"
        tabIndex={-1}
        className="relative mx-auto flex w-full max-w-xl flex-1 flex-col justify-start gap-10 px-5 pb-12 pt-28 outline-none sm:gap-12 sm:pb-16 sm:pt-32 lg:max-w-5xl"
      >
        <div key={pathname} className="page-in flex flex-col gap-14 sm:gap-16 lg:gap-20">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  )
}

/** Validates the `:lang` segment; legacy un-prefixed URLs are redirected to the detected language. */
function LangLayout() {
  const { lang } = useParams()
  const { pathname, search, hash } = useLocation()

  if (!isLang(lang)) {
    return <Navigate to={`/${detectLang()}${pathname}${search}${hash}`} replace />
  }

  return (
    <I18nProvider lang={lang}>
      <Shell />
    </I18nProvider>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />
      <Route path="/:lang" element={<LangLayout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="events/archive" element={<EventsArchive />} />
        <Route path="events/:slug" element={<EventDetail />} />
        <Route path="workshops" element={<Workshops />} />
        <Route path="workshop/:id" element={<WorkshopRoute />} />
        <Route path="projects" element={<Projects />} />
        <Route path="team" element={<Team />} />
        {/* the About page was replaced by Achievements: keep old links working */}
        <Route path="about" element={<Navigate to="../achievements" replace />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
