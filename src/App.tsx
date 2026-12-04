import { useEffect } from 'react'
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
import WorkshopDetail from './components/WorkshopDetail'
import Home from './pages/Home'
import Workshops from './pages/Workshops'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import Team from './pages/Team'
import Projects from './pages/Projects'
import { workshops } from './data/workshops'
import { I18nProvider, detectLang, isLang, useI18n } from './i18n'

function RedirectHome() {
  const { path } = useI18n()
  return <Navigate to={path('/')} replace />
}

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
    document.title = t.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description)
  }, [lang, t])

  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-brand-solid px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.nav.skip}
      </a>

      <div aria-hidden="true" className="matrix-bg fixed inset-0" />
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-solid/10 to-transparent"
      />

      <ScrollToTop />
      <ScrollProgress />
      <Navbar />

      <main
        id="main"
        tabIndex={-1}
        className="relative mx-auto flex w-full max-w-xl flex-1 flex-col justify-start gap-10 px-5 pb-12 pt-28 outline-none sm:gap-12 sm:pb-16 sm:pt-32 lg:max-w-5xl"
      >
        <div key={pathname} className="page-in flex flex-col gap-10 sm:gap-12">
          <Outlet />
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
        <Route path="events/:slug" element={<EventDetail />} />
        <Route path="workshops" element={<Workshops />} />
        <Route path="workshop/:id" element={<WorkshopRoute />} />
        <Route path="projects" element={<Projects />} />
        <Route path="team" element={<Team />} />
        <Route path="*" element={<RedirectHome />} />
      </Route>
    </Routes>
  )
}
