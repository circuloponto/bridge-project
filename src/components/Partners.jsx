import { MapPin } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'

/* Placeholder consortium — replace names, countries and links with the real partners. */
const PARTNERS = [
  { name: 'Inclusion Works', country: 'Portugal', role: 'Coordinator' },
  { name: 'Employment for All', country: 'Spain', role: 'Partner' },
  { name: 'SkillBridge Institute', country: 'Italy', role: 'Partner' },
  { name: 'Access Lab', country: 'Belgium', role: 'Partner' },
  { name: 'WorkAble Network', country: 'Poland', role: 'Partner' },
  { name: 'Inclusive Futures', country: 'Ireland', role: 'Partner' },
]

export default function Partners() {
  const ref = useReveal()

  return (
    <section id="partners" ref={ref} className="section" aria-labelledby="partners-title">
      <div className="container">
        <SectionHeader
          index="06"
          kicker="Partners"
          title={<span id="partners-title">Six organisations, one purpose</span>}
          lead="The consortium brings together NGOs, training institutes and employment specialists from six EU countries."
        />

        <ul className="partners-grid">
          {PARTNERS.map((p, i) => (
            <li key={p.name} className="partner" data-reveal style={{ '--stagger': `${i * 70}ms` }}>
              <span className={`partner__role${p.role === 'Coordinator' ? ' partner__role--lead' : ''}`}>
                {p.role}
              </span>
              <h3>{p.name}</h3>
              <p className="partner__country">
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                {p.country}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
