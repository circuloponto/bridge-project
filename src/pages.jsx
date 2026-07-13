import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { NAV_ITEMS } from './nav.js'
import { useLang } from './i18n/index.jsx'
import useReveal from './hooks/useReveal.js'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Objectives from './components/Objectives.jsx'
import TargetGroups from './components/TargetGroups.jsx'
import Activities from './components/Activities.jsx'
import Results from './components/Results.jsx'
import Partners from './components/Partners.jsx'
import News from './components/News.jsx'
import Contacts from './components/Contacts.jsx'

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — BRIDGE` : 'BRIDGE — Bridging Resources for Informal Disability careGiver Empowerment'
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}

/**
 * Shared page shell: sets title/description and provides an accessible h1
 * (section components render their visible headings as h2).
 */
function Page({ title, description, children }) {
  usePageMeta(title, description)
  return (
    <>
      {title && <h1 className="visually-hidden">{title}</h1>}
      {children}
    </>
  )
}

/* ------------------------------------------------------------------ home */

function ExploreGrid() {
  const { t } = useLang()
  const ref = useReveal()
  const items = NAV_ITEMS.filter((item) => item.id !== 'home')

  return (
    <section ref={ref} className="section explore" aria-labelledby="explore-title">
      <div className="container">
        <div className="section-header" data-reveal>
          <h2 id="explore-title">{t.ui.exploreTitle}</h2>
        </div>

        <ul className="explore__grid">
          {items.map((item, i) => (
            <li key={item.id} data-reveal style={{ '--stagger': `${i * 60}ms` }}>
              <Link to={item.path} className="explore__card">
                <span className="explore__icon" aria-hidden="true">
                  <item.icon size={24} strokeWidth={1.8} />
                </span>
                <span className="explore__text">
                  <span className="explore__label">{t.nav[item.id]}</span>
                </span>
                <ArrowUpRight className="explore__arrow" size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function HomePage() {
  const { t } = useLang()
  usePageMeta(null, t.slogan)
  return (
    <>
      <Hero />
      <About />
      <ExploreGrid />
    </>
  )
}

/* ----------------------------------------------------------- inner pages */

export function ObjectivesPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav.objectives} description={t.objectives.general}>
      <Objectives />
    </Page>
  )
}

export function TargetGroupsPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav['target-groups']} description={t.targetGroups.intro}>
      <TargetGroups />
    </Page>
  )
}

export function ActivitiesPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav.activities} description={t.activities.intro}>
      <Activities />
    </Page>
  )
}

export function ResultsPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav.results} description={t.results.intro}>
      <Results />
    </Page>
  )
}

export function PartnersPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav.partners} description={t.about.paragraphs[3]}>
      <Partners />
    </Page>
  )
}

export function NewsPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav.news} description={t.news[0]?.title}>
      <News />
    </Page>
  )
}

export function ContactsPage() {
  const { t } = useLang()
  return (
    <Page title={t.nav.contacts} description={`${t.contacts.email} · ${t.contacts.address}`}>
      <Contacts />
    </Page>
  )
}
