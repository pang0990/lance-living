import artImage from '../assets/images/art/art-practice.jpg'
import experienceImage from '../assets/images/experience/experience-table.jpg'
import flowerImage from '../assets/images/flower/flower-practice.jpg'
import scentImage from '../assets/images/scent/scent-practice.jpg'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'

const experiences = [
  ['Flower Arrangement', 'A practice of space, rhythm and seeing.', flowerImage],
  ['Scent Experience', 'A sensory study of atmosphere, memory and emotion.', scentImage],
  ['Art Creation', 'An open session in texture, gesture and personal choice.', artImage],
]

export function Experience() {
  return (
    <PageShell>
      <section className="page-hero experience-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Creative experiences</p>
          <h1>Come closer<br />to the process.</h1>
          <p>Small gatherings around flowers, scents and art — created for attention, curiosity and expression.</p>
        </div>
        <div className="page-hero-image"><img src={experienceImage} alt="A creative table in warm morning light" /></div>
      </section>

      <section className="upcoming section-pad">
        <Reveal className="upcoming-heading">
          <p className="eyebrow">In preparation</p>
          <h2>Upcoming<br />experiences.</h2>
          <p>Dates, locations and registration details will be shared after each experience is confirmed.</p>
        </Reveal>
        <div className="experience-list">
          {experiences.map(([title, text, image], index) => (
            <Reveal className="experience-item" key={title as string} delay={index * 0.06}>
              <div className="experience-item-image"><img src={image as string} alt={`${title} preview`} loading="lazy" /></div>
              <div className="experience-item-copy">
                <p className="experience-count">0{index + 1}</p>
                <h3>{title}</h3>
                <p>{text}</p>
                <span>Details coming soon</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="archive-note">
        <Reveal>
          <p className="eyebrow">Past experiences</p>
          <h2>The archive will open<br />after our first gathering.</h2>
          <p>Only real photographs, stories and participant creations will be added here.</p>
        </Reveal>
      </section>
    </PageShell>
  )
}
