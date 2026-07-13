import { CheckCircle2, FileText } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function Results() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section
      id="results"
      ref={ref}
      className="section section--tinted"
      aria-labelledby="results-title"
    >
      <div className="container">
        <SectionHeader
          index="05"
          kicker={t.nav.results}
          title={<span id="results-title">{t.nav.results}</span>}
          lead={t.results.intro}
        />

        <h3 className="results__subtitle" data-reveal>
          {t.results.tangibleTitle}
        </h3>
        <ul className="deliverables">
          {t.results.tangible.map((d, i) => (
            <li key={d.title} className="deliverable" data-reveal style={{ '--stagger': `${(i % 4) * 60}ms` }}>
              <span className="deliverable__icon" aria-hidden="true">
                <FileText size={22} strokeWidth={1.8} />
              </span>
              <div className="deliverable__text">
                <h4>{d.title}</h4>
                {d.text && <p>{d.text}</p>}
              </div>
            </li>
          ))}
        </ul>

        <h3 className="results__subtitle" data-reveal>
          {t.results.impactTitle}
        </h3>
        <ul className="impact">
          {t.results.impact.map((text, i) => (
            <li key={i} className="impact__item" data-reveal style={{ '--stagger': `${i * 70}ms` }}>
              <CheckCircle2 size={21} strokeWidth={1.9} aria-hidden="true" />
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
