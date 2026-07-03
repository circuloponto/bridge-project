import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { NAV_ITEMS } from './nav.js'
import useReveal from './hooks/useReveal.js'
import Hero from './components/Hero.jsx'
import Objectives from './components/Objectives.jsx'
import TargetGroups from './components/TargetGroups.jsx'
import Activities from './components/Activities.jsx'
import Results from './components/Results.jsx'
import Partners from './components/Partners.jsx'
import News from './components/News.jsx'
import Contacts from './components/Contacts.jsx'

const SITE_TITLE = 'BRIDGE — Supported Employment | Co-funded by the European Union'

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — BRIDGE Supported Employment` : SITE_TITLE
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
  const ref = useReveal()
  const items = NAV_ITEMS.filter((item) => item.id !== 'home')

  return (
    <section ref={ref} className="section explore" aria-labelledby="explore-title">
      <div className="container">
        <div className="section-header" data-reveal>
          <p className="kicker">The project at a glance</p>
          <h2 id="explore-title">Explore BRIDGE</h2>
        </div>

        <ul className="explore__grid">
          {items.map((item, i) => (
            <li key={item.id} data-reveal style={{ '--stagger': `${i * 60}ms` }}>
              <Link to={item.path} className="explore__card">
                <span className="explore__icon" aria-hidden="true">
                  <item.icon size={24} strokeWidth={1.8} />
                </span>
                <span className="explore__text">
                  <span className="explore__label">{item.label}</span>
                  <span className="explore__desc">{item.description}</span>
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
  usePageMeta(
    null,
    'BRIDGE is a European cooperation project building pathways to inclusive employment. We connect people with disabilities, employers and professionals through the Supported Employment model.',
  )
  return (
    <>
      <Hero />
      <ExploreGrid />
    </>
  )
}

/* ----------------------------------------------------------- inner pages */

export function ObjectivesPage() {
  return (
    <Page
      title="Objectives"
      description="Four commitments guide the BRIDGE project: access to the open labour market, capacity building, employer engagement and policy change."
    >
      <Objectives />
    </Page>
  )
}

export function TargetGroupsPage() {
  return (
    <Page
      title="Target groups"
      description="BRIDGE works with jobseekers facing barriers, employment professionals, employers and policy makers."
    >
      <TargetGroups />
    </Page>
  )
}

export function ActivitiesPage() {
  return (
    <Page
      title="Activities"
      description="Five work packages take BRIDGE from research to training, pilot job placements and policy dialogue."
    >
      <Activities />
    </Page>
  )
}

export function ResultsPage() {
  return (
    <Page
      title="Results"
      description="Open-licence outputs of the BRIDGE project: research report, training toolkit, employer guide and policy recommendations."
    >
      <Results />
    </Page>
  )
}

export function PartnersPage() {
  return (
    <Page
      title="Partners"
      description="Six organisations from six EU countries form the BRIDGE consortium."
    >
      <Partners />
    </Page>
  )
}

export function NewsPage() {
  return (
    <Page title="News" description="Latest news and updates from the BRIDGE project.">
      <News />
    </Page>
  )
}

export function ContactsPage() {
  return (
    <Page
      title="Contacts"
      description="Get in touch with the BRIDGE project team — questions, partnership ideas or press enquiries."
    >
      <Contacts />
    </Page>
  )
}
