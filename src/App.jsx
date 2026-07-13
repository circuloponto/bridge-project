import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { useLang } from './i18n/index.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'
import {
  HomePage,
  ObjectivesPage,
  TargetGroupsPage,
  ActivitiesPage,
  ResultsPage,
  PartnersPage,
  NewsPage,
  ContactsPage,
} from './pages.jsx'

/** On route change: jump to the top and move focus into the new page. */
function useRouteReset(mainRef, pathname) {
  useEffect(() => {
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, mainRef])
}

export default function App() {
  const { t } = useLang()
  const mainRef = useRef(null)
  const { pathname } = useLocation()
  useRouteReset(mainRef, pathname)

  return (
    <>
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>

      <ScrollProgress />
      <Header />

      <main id="main" ref={mainRef} tabIndex={-1} className="page">
        {/* keyed by route so the enter animation replays on navigation */}
        <div key={pathname} className="route-view">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/objectives" element={<ObjectivesPage />} />
            <Route path="/target-groups" element={<TargetGroupsPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </>
  )
}
