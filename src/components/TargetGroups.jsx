import { Building2, HeartHandshake, Landmark, Users } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'

const GROUPS = [
  {
    icon: Users,
    title: 'Jobseekers facing barriers',
    text: 'People with disabilities, long-term unemployment or other disadvantage who want real work — and the individualised support to get there.',
  },
  {
    icon: HeartHandshake,
    title: 'Employment professionals',
    text: 'Job coaches, counsellors and NGO staff who guide each placement, from profiling and job finding to long-term on-the-job support.',
  },
  {
    icon: Building2,
    title: 'Employers & HR teams',
    text: 'Companies of every size ready to open recruitment, adapt workplaces and discover the business case for inclusive teams.',
  },
  {
    icon: Landmark,
    title: 'Policy makers & services',
    text: 'Public employment services, municipalities and decision makers who can scale Supported Employment from pilot to policy.',
  },
]

export default function TargetGroups() {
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
          kicker="Target groups"
          title={<span id="target-groups-title">Who the project serves</span>}
          lead="Inclusion only works when everyone around the job is involved. BRIDGE works with four groups at once."
        />

        <ul className="cards-grid">
          {GROUPS.map((g, i) => (
            <li key={g.title} className="card" data-reveal style={{ '--stagger': `${i * 90}ms` }}>
              <span className="card__icon" aria-hidden="true">
                <g.icon size={26} strokeWidth={1.8} />
              </span>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
