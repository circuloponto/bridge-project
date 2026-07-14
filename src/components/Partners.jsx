import { ArrowUpRight } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import { PARTNER_LOGOS } from '../partnerLogos.js'
import SectionHeader from './SectionHeader.jsx'

export default function Partners() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section id="partners" ref={ref} className="section" aria-labelledby="partners-title">
      <div className="container">
        <SectionHeader
          index="06"
          kicker={t.nav.partners}
          title={<span id="partners-title">{t.nav.partners}</span>}
        />

        <ul className="partners-grid">
          {t.partners.map((p, i) => (
            <li key={p.url} className="partner" data-reveal style={{ '--stagger': `${(i % 3) * 80}ms` }}>
              <div className="partner__logo">
                {PARTNER_LOGOS[i].svg ? (
                  <span
                    className="partner__logo-svg"
                    style={{ height: `${PARTNER_LOGOS[i].h}px` }}
                    role="img"
                    aria-label={p.name}
                    dangerouslySetInnerHTML={{ __html: PARTNER_LOGOS[i].svg }}
                  />
                ) : (
                  <img
                    src={PARTNER_LOGOS[i].src}
                    alt={p.name}
                    loading="lazy"
                    style={{ height: `${PARTNER_LOGOS[i].h}px` }}
                  />
                )}
              </div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <a
                className="partner__more"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.moreLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
