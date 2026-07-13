import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function Objectives() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section id="objectives" ref={ref} className="section" aria-labelledby="objectives-title">
      <div className="container objectives">
        <div className="objectives__intro">
          <SectionHeader
            index="02"
            kicker={t.nav.objectives}
            title={<span id="objectives-title">{t.objectives.generalTitle}</span>}
            lead={t.objectives.general}
          />
        </div>

        <div className="objectives__specific">
          <h3 className="objectives__subtitle" data-reveal>
            {t.objectives.specificTitle}
          </h3>
          <ol className="objectives__list">
            {t.objectives.specific.map((text, i) => (
              <li key={i} className="objective" data-reveal style={{ '--stagger': `${i * 70}ms` }}>
                <span className="objective__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
