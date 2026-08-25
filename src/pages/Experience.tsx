import experienceImage from '../assets/images/experience/experience-table.jpg'
import { Link } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { experiences } from '../data/content'

export function Experience() {
  return (
    <PageShell>
      <section className="page-hero experience-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Three core experiences</p>
          <h1>Read.<br />Notice.<br />Make.</h1>
          <p>從一段親身經驗開始，把花、金箔與香氣裡的觀看，帶進一場可以親自參與的創作練習。</p>
        </div>
        <div className="page-hero-image"><img src={experienceImage} alt="自然光中的創作桌面" /></div>
      </section>

      <section className="experience-index section-pad">
        <Reveal className="experience-index-intro">
          <p className="eyebrow">Editorial story → Creative practice</p>
          <h2>Three ways of<br />returning to attention.</h2>
          <p>每個 Experience 都從主理人的一段經驗開始，再延伸成一場可以被親自經歷的活動。</p>
        </Reveal>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <Reveal className="experience-item" key={experience.slug} delay={index * 0.05}>
              <Link className="experience-item-image" to={`/experience/${experience.slug}`}>
                <img src={experience.image} alt={experience.alt} loading="lazy" />
              </Link>
              <div className="experience-item-copy">
                <p className="experience-count">{experience.number}</p>
                <p className="eyebrow">EXPERIENCE {experience.number} · {experience.label}</p>
                <h2><Link to={`/experience/${experience.slug}`}>{experience.title}</Link></h2>
                <p className="experience-medium">{experience.medium}</p>
                <p>{experience.lead}</p>
                <p className="experience-theme">{experience.theme}</p>
                <Link className="text-link" to={`/experience/${experience.slug}`}>Read the story <span aria-hidden="true">↗</span></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
