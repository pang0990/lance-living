import { Link } from 'react-router-dom'
import { journalArticles } from '../../data/journal'
import { Reveal } from '../Reveal'

export function JournalPreview() {
  return (
    <section className="journal-preview section-pad">
      <div className="journal-heading">
        <div>
          <p className="eyebrow">Journal</p>
          <h2>Ways of<br />Choosing.</h2>
        </div>
        <Link className="text-link" to="/journal">Read journal <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="journal-grid">
        {journalArticles.slice(0, 3).map((article, index) => (
          <Reveal className="journal-card" delay={index * 0.06} key={article.title}>
            <Link className="journal-image" to={`/journal/${article.slug}`}><img src={article.image} alt={article.alt} loading="lazy" /></Link>
            <p className="eyebrow">{article.number} · {article.category}</p>
            <h3><Link to={`/journal/${article.slug}`}>{article.title}</Link></h3>
            <p className="journal-meta">{article.subtitle}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
