import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import { EU_BADGE } from '../i18n/euBadge.js'
import mark from '../assets/bridge-mark.png'

export default function Hero() {
  const { t, lang } = useLang()
  const ref = useReveal()

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <img
            className="hero__eu"
            src={EU_BADGE[lang]}
            alt={t.ui.cofunded}
            width="220"
            data-reveal
          />

          <h1 id="hero-title" data-reveal style={{ '--stagger': '80ms' }}>
            {t.slogan}
          </h1>

          <p className="hero__lead" data-reveal style={{ '--stagger': '160ms' }}>
            {t.about.paragraphs[0]}
          </p>

          <div className="hero__actions" data-reveal style={{ '--stagger': '240ms' }}>
            <a className="btn btn--primary" href="#about">
              {t.ui.explore}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link className="btn btn--ghost" to="/contacts">
              {t.ui.getInTouch}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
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
        </div>
      </div>
    </section>
  )
}
