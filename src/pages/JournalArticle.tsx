import { Link, Navigate, useParams } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { journalArticles } from '../data/journal'

export function JournalArticle() {
  const { slug } = useParams()
  const article = journalArticles.find((item) => item.slug === slug)

  if (!article) return <Navigate to="/journal" replace />

  const currentIndex = journalArticles.indexOf(article)
  const nextArticle = journalArticles[(currentIndex + 1) % journalArticles.length]

  return (
    <PageShell>
      <article className="journal-article">
        <header className="article-cover journal-cover">
          <div className="article-cover-copy">
            <p className="eyebrow">Journal {article.number} · {article.category}</p>
            <h1>{article.title}</h1>
            <p lang="zh-Hant">{article.subtitle}</p>
          </div>
          <div className="article-cover-image"><img src={article.image} alt={article.alt} /></div>
        </header>

        <section className="article-reading journal-reading section-pad">
          <aside>
            <p className="eyebrow">LANCÉ Living Journal</p>
            <p>Ways of Choosing</p>
          </aside>
          <Reveal className="article-body">
            <div lang="zh-Hant">
              {article.paragraphs.map((paragraph, index) => (
                <p className={index === 0 ? 'article-lead' : ''} key={`${index}-${paragraph}`}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </section>

        <nav className="next-article section-pad" aria-label="Journal navigation">
          <p className="eyebrow">Continue reading · {nextArticle.number}</p>
          <Link to={`/journal/${nextArticle.slug}`}>
            <span>{nextArticle.title}</span>
            <small>{nextArticle.subtitle}</small>
          </Link>
        </nav>
      </article>
    </PageShell>
  )
}
