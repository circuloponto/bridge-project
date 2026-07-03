import {
  BookOpen,
  ClipboardList,
  FileSearch,
  HeartHandshake,
  Megaphone,
} from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'

const ACTIVITIES = [
  {
    icon: ClipboardList,
    phase: 'Months 1–36',
    title: 'Project management & quality',
    text: 'Transnational coordination, quality assurance and evaluation across the whole partnership.',
  },
  {
    icon: FileSearch,
    phase: 'Months 1–8',
    title: 'Research & needs mapping',
    text: 'A comparative study of Supported Employment practice in each partner country, grounded in interviews with jobseekers, professionals and employers.',
  },
  {
    icon: BookOpen,
    phase: 'Months 6–18',
    title: 'Training programme & toolkit',
    text: 'A modular curriculum and practical toolkit for job coaches and employers, built on the five-stage Supported Employment process and tested in every country.',
  },
  {
    icon: HeartHandshake,
    phase: 'Months 16–32',
    title: 'Pilot placements & coaching',
    text: 'Real job matching in real companies: individual profiling, employer engagement, placement and sustained on-the-job support for participants.',
  },
  {
    icon: Megaphone,
    phase: 'Months 24–36',
    title: 'Dissemination & policy dialogue',
    text: 'Multiplier events in each country, a final European conference and policy recommendations drawn from the pilots’ evidence.',
  },
]

export default function Activities() {
  const ref = useReveal()

  return (
    <section id="activities" ref={ref} className="section" aria-labelledby="activities-title">
      <div className="container">
        <SectionHeader
          index="04"
          kicker="Activities"
          title={<span id="activities-title">How the work unfolds</span>}
          lead="Five work packages take the project from evidence to practice to policy."
        />

        <ol className="timeline">
          {ACTIVITIES.map((a, i) => (
            <li key={a.title} className="timeline__item" data-reveal style={{ '--stagger': `${i * 80}ms` }}>
              <span className="timeline__marker" aria-hidden="true">
                <a.icon size={22} strokeWidth={1.8} />
              </span>
              <div className="timeline__body">
                <p className="timeline__meta">
                  <span className="timeline__wp">WP{i + 1}</span>
                  <span className="timeline__phase">{a.phase}</span>
                </p>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
