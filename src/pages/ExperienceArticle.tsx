import { Link, Navigate, useParams } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { experiences } from '../data/content'

export function ExperienceArticle() {
  const { slug } = useParams()
  const experience = experiences.find((item) => item.slug === slug)

  if (!experience) return <Navigate to="/experience" replace />

  return (
    <PageShell>
      <article className="experience-article">
        <header className="article-cover experience-cover">
          <div className="article-cover-copy">
            <p className="eyebrow">EXPERIENCE {experience.number} · {experience.label}</p>
            <h1>{experience.title}</h1>
            <p>{experience.storyTitle}</p>
          </div>
          <div className="article-cover-image"><img src={experience.image} alt={experience.alt} /></div>
        </header>

        <section className="article-reading section-pad">
          <aside>
            <p className="eyebrow">The story</p>
            <p>{experience.medium}</p>
          </aside>
          <Reveal className="article-body">
            {experience.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <blockquote>
              <span>What it left with me</span>
              {experience.takeaway}
            </blockquote>
          </Reveal>
        </section>

        <section className="activity-panel">
          <div className="activity-image"><img src={experience.image} alt="" loading="lazy" /></div>
          <Reveal className="activity-card">
            <p className="eyebrow">Upcoming Experience · In preparation</p>
            <h2>{experience.activity.title}</h2>
            <h3>{experience.activity.type}</h3>
            <p className="activity-line">{experience.activity.line}</p>
            <p>{experience.activity.description}</p>
            <dl className="activity-details">
              <div><dt>Date</dt><dd>To be announced</dd></div>
              <div><dt>Location</dt><dd>To be announced</dd></div>
              <div><dt>Registration</dt><dd>Opening soon</dd></div>
            </dl>
            <button className="registration-button" type="button" disabled>開放報名時通知我 <span aria-hidden="true">↗</span></button>
            <p className="registration-note">報名表單開放後，按鈕將直接連到活動表單。</p>
          </Reveal>
        </section>

        <nav className="article-back section-pad" aria-label="Experience navigation">
          <Link className="text-link" to="/experience">← All experiences</Link>
        </nav>
      </article>
    </PageShell>
  )
}
