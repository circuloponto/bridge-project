import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, HeartHandshake, Users } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import mark from '../assets/bridge-mark.png'
import EuEmblem from './EuEmblem.jsx'
import CountUp from './CountUp.jsx'

const STATS = [
  { value: '6', label: 'partner organisations in 6 EU countries' },
  { value: '36', label: 'months of transnational cooperation' },
  { value: '500+', label: 'people reached across the partnership' },
]

export default function Hero() {
  const ref = useReveal()

  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__badge" data-reveal>
            <EuEmblem className="hero__badge-flag" />
            Co-funded by the European Union
          </p>

          <h1 id="hero-title" data-reveal style={{ '--stagger': '80ms' }}>
            Building <em>bridges</em> to inclusive employment.
          </h1>

          <p className="hero__lead" data-reveal style={{ '--stagger': '160ms' }}>
            BRIDGE is a European cooperation project putting the Supported
            Employment model to work — so that people with disabilities and
            other disadvantaged groups find, keep and grow in real jobs, in
            real workplaces.
          </p>

          <div className="hero__actions" data-reveal style={{ '--stagger': '240ms' }}>
            <Link className="btn btn--primary" to="/objectives">
              Explore the project
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="btn btn--ghost" to="/contacts">
              Get in touch
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <dl className="hero__stats" data-reveal style={{ '--stagger': '320ms' }}>
            {STATS.map((s) => (
              <div key={s.label} className="hero__stat">
                <dt className="visually-hidden">{s.label}</dt>
                <dd>
                  <strong>
                    <CountUp value={s.value} />
                  </strong>
                  <span>{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__halo"></div>
          <svg className="hero__orbit" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="48.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.45"
              strokeDasharray="1.6 3.2"
            />
            <circle className="hero__orbit-dot" cx="50" cy="1.5" r="1.6" fill="currentColor" />
          </svg>
          <img src={mark} alt="" className="hero__mark" width="360" height="360" />
          <span className="hero__chip hero__chip--1">
            <Users size={16} strokeWidth={2} />
            Inclusion
          </span>
          <span className="hero__chip hero__chip--2">
            <Briefcase size={16} strokeWidth={2} />
            Employment
          </span>
          <span className="hero__chip hero__chip--3">
            <HeartHandshake size={16} strokeWidth={2} />
            Support
          </span>
        </div>
      </div>
    </section>
  )
}
