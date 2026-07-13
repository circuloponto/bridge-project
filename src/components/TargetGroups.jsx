import { Accessibility, HeartHandshake, Network, Stethoscope } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import SectionHeader from './SectionHeader.jsx'

const ICONS = [HeartHandshake, Stethoscope, Accessibility, Network]

export default function TargetGroups() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section
      id="target-groups"
      ref={ref}
      className="section section--tinted"
      aria-labelledby="target-groups-title"
    >
      <div className="container">
        <SectionHeader
          index="03"
          kicker={t.nav['target-groups']}
          title={<span id="target-groups-title">{t.nav['target-groups']}</span>}
          lead={t.targetGroups.intro}
        />

        <ul className="cards-grid cards-grid--two">
          {t.targetGroups.groups.map((g, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <li key={g.title} className="card" data-reveal style={{ '--stagger': `${i * 90}ms` }}>
                <span className="card__icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.8} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
