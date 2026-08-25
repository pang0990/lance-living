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
        <p className="eyebrow">Story into practice</p>
        <h2>Read. Notice.<br />Then make.</h2>
        <p>從花藝、金箔與香氣中的一段真實經驗開始，再把其中的觀看與感受，帶進一場可以親自參與的創作練習。</p>
        <Link className="text-link" to="/experience">Discover the three experiences <span aria-hidden="true">↗</span></Link>
      </Reveal>
    </section>
  )
}
