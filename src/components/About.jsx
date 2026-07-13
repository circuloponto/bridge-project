import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'

/** "About the Project" — the welcome text, verbatim from the project documents. */
export default function About() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section id="about" ref={ref} className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="section-header" data-reveal>
          <span className="section-header__ghost" aria-hidden="true">
            01
          </span>
          <p className="kicker">{t.nav.home}</p>
          <h2 id="about-title">{t.about.welcome}</h2>
        </div>

        <div className="about__body">
          {t.about.paragraphs.map((p, i) => (
            <p key={i} data-reveal style={{ '--stagger': `${i * 80}ms` }}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
