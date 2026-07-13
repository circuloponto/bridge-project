import { Newspaper } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function News() {
  const { t } = useLang()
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
          kicker={t.nav.news}
          title={<span id="news-title">{t.nav.news}</span>}
        />

        <div className="articles">
          {t.news.map((article) => (
            <article key={article.title} className="article" data-reveal>
              <div className="article__band" aria-hidden="true">
                <Newspaper size={26} strokeWidth={1.7} />
              </div>
              <div className="article__body">
                <h3>{article.title}</h3>
                {article.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
