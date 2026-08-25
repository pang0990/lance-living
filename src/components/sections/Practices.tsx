import { Link } from 'react-router-dom'
import { practices } from '../../data/content'
import { Reveal } from '../Reveal'

export function Practices() {
  return (
    <section className="practices section-pad" aria-labelledby="practices-title">
      <div className="section-heading">
        <p className="eyebrow">Three practices</p>
        <h2 id="practices-title">A language for<br />everyday life.</h2>
      </div>
      <div className="practice-list">
        {practices.map((practice, index) => (
          <article className={`practice-row practice-${index + 1}`} key={practice.eyebrow}>
            <Reveal className="practice-image-wrap">
              <img src={practice.image} alt={practice.alt} loading="lazy" />
            </Reveal>
            <Reveal className="practice-copy" delay={0.08}>
              <p className="practice-number">0{index + 1}</p>
              <p className="eyebrow">{practice.eyebrow}</p>
              <h3>{practice.title}</h3>
              <p>{practice.text}</p>
              <p className="practice-theme">{practice.theme}</p>
              <Link className="text-link" to={`/experience/${practice.slug}`}>Read the story <span aria-hidden="true">↗</span></Link>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}
