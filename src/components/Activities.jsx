import { BookOpen, FlaskConical, Megaphone, MonitorSmartphone, Video } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import SectionHeader from './SectionHeader.jsx'

const ICONS = [BookOpen, MonitorSmartphone, Video, FlaskConical, Megaphone]

export default function Activities() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section id="activities" ref={ref} className="section" aria-labelledby="activities-title">
      <div className="container">
        <SectionHeader
          index="04"
          kicker={t.nav.activities}
          title={<span id="activities-title">{t.nav.activities}</span>}
          lead={t.activities.intro}
        />

        <ol className="timeline">
          {t.activities.items.map((a, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <li key={a.title} className="timeline__item" data-reveal style={{ '--stagger': `${i * 80}ms` }}>
                <span className="timeline__marker" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <div className="timeline__body">
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
