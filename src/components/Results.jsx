import { ArrowUpRight, FileText } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'
import CountUp from './CountUp.jsx'

const NUMBERS = [
  { value: '120', label: 'professionals trained in Supported Employment' },
  { value: '90', label: 'pilot job placements with on-the-job support' },
  { value: '60', label: 'employers engaged in inclusive recruitment' },
  { value: '6', label: 'languages for every public resource' },
]

const DELIVERABLES = [
  {
    title: 'Comparative research report',
    text: 'The state of Supported Employment across the six partner countries.',
    status: 'Coming soon',
  },
  {
    title: 'Training curriculum & toolkit',
    text: 'A modular, open-licence programme for job coaches and employers.',
    status: 'Coming soon',
  },
  {
    title: 'Employer engagement guide',
    text: 'Practical steps for inclusive recruitment and workplace adaptation.',
    status: 'Coming soon',
  },
  {
    title: 'Policy recommendations',
    text: 'Evidence from the pilots, addressed to national and EU decision makers.',
    status: 'Coming soon',
  },
]

export default function Results() {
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
          kicker="Results"
          title={<span id="results-title">What the project will deliver</span>}
          lead="Every output is published under an open licence, free for anyone to use and adapt."
        />

        <dl className="numbers" data-reveal>
          {NUMBERS.map((n) => (
            <div key={n.label} className="numbers__item">
              <dt>{n.label}</dt>
              <dd>
                <CountUp value={n.value} />
              </dd>
            </div>
          ))}
        </dl>

        <ul className="deliverables">
          {DELIVERABLES.map((d, i) => (
            <li key={d.title} className="deliverable" data-reveal style={{ '--stagger': `${i * 80}ms` }}>
              <span className="deliverable__icon" aria-hidden="true">
                <FileText size={22} strokeWidth={1.8} />
              </span>
              <div className="deliverable__text">
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
              <span className="deliverable__status">{d.status}</span>
              <ArrowUpRight className="deliverable__arrow" size={18} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
