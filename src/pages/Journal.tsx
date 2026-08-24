import brandImage from '../assets/images/brand/brand-still-life.jpg'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { journalCategories, journalNotes } from '../data/content'

export function Journal() {
  return (
    <PageShell>
      <section className="journal-hero">
        <div className="journal-hero-image"><img src={brandImage} alt="A quiet still life in natural light" /></div>
        <div className="journal-hero-copy">
          <p className="eyebrow">The journal</p>
          <h1>Notes on how<br />we choose to live.</h1>
          <p>Observations on living, flowers, scent, art and the making of LANCÉ.</p>
        </div>
      </section>

      <section className="journal-page section-pad">
        <nav className="category-list" aria-label="Journal categories">
          {journalCategories.map((category) => <span key={category}>{category}</span>)}
        </nav>
        <div className="journal-feed">
          {journalNotes.map((note, index) => (
            <Reveal className="journal-feed-item" key={note.title} delay={index * 0.05}>
              <div className="journal-feed-image"><img src={note.image} alt={note.alt} loading="lazy" /></div>
              <div>
                <p className="eyebrow">{note.category}</p>
                <h2>{note.title}</h2>
                <p className="journal-meta">{note.status}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="journal-empty-note">
          <p>These first article themes are previews. Full writing will be published only when the original essays are ready.</p>
        </Reveal>
      </section>
    </PageShell>
  )
}
