import brandImage from '../assets/images/brand/brand-still-life.jpg'
import { Link } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { journalArticles, journalCategories } from '../data/journal'

export function Journal() {
  return (
    <PageShell>
      <section className="journal-hero">
        <div className="journal-hero-image"><img src={brandImage} alt="自然光中的生活靜物" /></div>
        <div className="journal-hero-copy">
          <p className="eyebrow">LANCÉ Living Journal · Editorial Series 01</p>
          <h1>Ways of<br />Choosing.</h1>
          <p>十篇關於觀看、品味、空間與選擇的生活觀察。不是尋找一個風格名稱，而是慢慢辨認什麼真正適合自己。</p>
        </div>
      </section>

      <section className="journal-page section-pad">
        <nav className="category-list" aria-label="Journal categories">
          {journalCategories.map((category) => <span key={category}>{category}</span>)}
        </nav>
        <div className="journal-feed">
          {journalArticles.map((article, index) => (
            <Reveal className="journal-feed-item" key={article.slug} delay={index * 0.035}>
              <Link className="journal-feed-image" to={`/journal/${article.slug}`}>
                <img src={article.image} alt={article.alt} loading="lazy" />
              </Link>
              <div className="journal-feed-copy">
                <p className="eyebrow">{article.number} · {article.category}</p>
                <h2><Link to={`/journal/${article.slug}`}>{article.title}</Link></h2>
                <p className="journal-subtitle">{article.subtitle}</p>
                <Link className="text-link" to={`/journal/${article.slug}`}>Read the article <span aria-hidden="true">↗</span></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
