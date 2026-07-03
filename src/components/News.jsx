import { ArrowRight, FileSearch, Newspaper, Users } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'

/* Placeholder articles — swap for real posts (or a CMS feed) as the project progresses. */
const POSTS = [
  {
    icon: Users,
    date: '2026-06-12',
    dateLabel: '12 June 2026',
    tag: 'Meeting',
    title: 'Partnership kicks off in Lisbon',
    text: 'The six partners met for two days to align on methodology, quality plan and the first research phase.',
  },
  {
    icon: FileSearch,
    date: '2026-05-28',
    dateLabel: '28 May 2026',
    tag: 'Research',
    title: 'National surveys are now open',
    text: 'Jobseekers, coaches and employers in six countries are invited to share their experience of supported employment.',
  },
  {
    icon: Newspaper,
    date: '2026-05-02',
    dateLabel: '2 May 2026',
    tag: 'Project',
    title: 'BRIDGE is officially underway',
    text: 'Our EU co-funded project starts its 36-month journey towards more inclusive labour markets.',
  },
]

export default function News() {
  const ref = useReveal()

  return (
    <section
      id="news"
      ref={ref}
      className="section section--tinted"
      aria-labelledby="news-title"
    >
      <div className="container">
        <SectionHeader
          index="07"
          kicker="News"
          title={<span id="news-title">Latest from the project</span>}
        />

        <ul className="news-grid">
          {POSTS.map((post, i) => (
            <li key={post.title} data-reveal style={{ '--stagger': `${i * 90}ms` }}>
              <article className="news-card">
                <div className="news-card__media" aria-hidden="true">
                  <post.icon size={30} strokeWidth={1.6} />
                </div>
                <div className="news-card__body">
                  <p className="news-card__meta">
                    <span className="news-card__tag">{post.tag}</span>
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </p>
                  <h3>{post.title}</h3>
                  <p>{post.text}</p>
                  <p className="news-card__more" aria-hidden="true">
                    Read more <ArrowRight size={15} />
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
