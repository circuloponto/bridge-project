import { Briefcase, Building2, GraduationCap, Landmark } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'

const OBJECTIVES = [
  {
    icon: Briefcase,
    title: 'Open real doors to the labour market',
    text: 'Support people with disabilities and other disadvantaged groups into paid work in ordinary workplaces — matching individual strengths with real vacancies, not sheltered alternatives.',
  },
  {
    icon: GraduationCap,
    title: 'Equip the professionals who make it happen',
    text: 'Train job coaches, counsellors and employment professionals in the five-stage Supported Employment methodology, from engagement to on-the-job support.',
  },
  {
    icon: Building2,
    title: 'Bring employers on board',
    text: 'Work with companies and HR teams to design inclusive recruitment, reasonable accommodations and workplace cultures where diverse teams thrive.',
  },
  {
    icon: Landmark,
    title: 'Move policy and practice forward',
    text: 'Turn what the partnership learns into evidence-based recommendations, so Supported Employment becomes a mainstream option in public employment services across Europe.',
  },
]

export default function Objectives() {
  const ref = useReveal()

  return (
    <section id="objectives" ref={ref} className="section" aria-labelledby="objectives-title">
      <div className="container objectives">
        <div className="objectives__intro">
          <SectionHeader
            index="02"
            kicker="Objectives"
            title={<span id="objectives-title">What we set out to change</span>}
            lead="Four commitments guide everything the partnership does over the project's lifetime."
          />
        </div>

        <ol className="objectives__list">
          {OBJECTIVES.map((o, i) => (
            <li key={o.title} className="objective" data-reveal style={{ '--stagger': `${i * 90}ms` }}>
              <span className="objective__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="objective__icon" aria-hidden="true">
                <o.icon size={24} strokeWidth={1.8} />
              </span>
              <div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
