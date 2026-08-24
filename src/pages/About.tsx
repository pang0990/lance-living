import brandImage from '../assets/images/brand/brand-still-life.jpg'
import flowerImage from '../assets/images/flower/flower-practice.jpg'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'

const beliefs = [
  ['SEE', 'To learn to look again.', 'Notice form, space and the beauty already present.'],
  ['FEEL', 'To return to feeling.', 'Let scent, memory and atmosphere bring us back to ourselves.'],
  ['CREATE', 'To leave a choice of our own.', 'Make without chasing a perfect answer.'],
]

export function About() {
  return (
    <PageShell>
      <section className="page-hero about-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">Brand philosophy</p>
          <h1>Life is not a<br />ready-made answer.</h1>
          <p>It takes shape through the ways we see, feel and create.</p>
        </div>
        <div className="page-hero-image"><img src={brandImage} alt="Books, branches and natural objects in warm light" /></div>
      </section>

      <section className="beliefs section-pad">
        <Reveal className="beliefs-intro">
          <p className="eyebrow">Our core beliefs</p>
          <h2>Three quiet acts.<br />One personal language.</h2>
        </Reveal>
        <div className="belief-list">
          {beliefs.map(([label, title, text], index) => (
            <Reveal className="belief-row" key={label} delay={index * 0.06}>
              <p className="belief-index">0{index + 1}</p>
              <p className="eyebrow">{label}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="story-image"><img src={flowerImage} alt="A floral arrangement against a quiet wall" loading="lazy" /></div>
        <Reveal className="story-copy">
          <p className="eyebrow">The story is beginning</p>
          <h2>A space still<br />taking shape.</h2>
          <p>LANCÉ Living begins with a simple belief: attention changes the way a life feels. The founder story, brand origin and cultural background will be added here when those chapters are ready to be shared.</p>
        </Reveal>
      </section>
    </PageShell>
  )
}
