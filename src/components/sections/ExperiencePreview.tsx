import { Link } from 'react-router-dom'
import experienceImage from '../../assets/images/experience/experience-table.jpg'
import { Reveal } from '../Reveal'

export function ExperiencePreview() {
  return (
    <section className="experience-preview">
      <Reveal className="experience-image">
        <img src={experienceImage} alt="A creative table with flowers, brushes and artist materials" loading="lazy" />
      </Reveal>
      <Reveal className="experience-copy">
        <p className="eyebrow">Creative experiences</p>
        <h2>Gather, notice,<br />and make.</h2>
        <p>Creative experiences designed around flowers, scents and art. The first gatherings are now being shaped.</p>
        <Link className="text-link" to="/experience">Explore experiences <span aria-hidden="true">↗</span></Link>
      </Reveal>
    </section>
  )
}
