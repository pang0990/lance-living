import { Link } from 'react-router-dom'
import { journalNotes } from '../../data/content'
import { Reveal } from '../Reveal'

export function JournalPreview() {
  return (
    <section className="journal-preview section-pad">
      <div className="journal-heading">
        <div>
          <p className="eyebrow">Journal</p>
          <h2>Notes for a<br />more attentive life.</h2>
        </div>
        <Link className="text-link" to="/journal">Read journal <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="journal-grid">
        {journalNotes.map((note, index) => (
          <Reveal className="journal-card" delay={index * 0.06} key={note.title}>
            <div className="journal-image"><img src={note.image} alt={note.alt} loading="lazy" /></div>
            <p className="eyebrow">{note.category}</p>
            <h3>{note.title}</h3>
            <p className="journal-meta">{note.status}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
