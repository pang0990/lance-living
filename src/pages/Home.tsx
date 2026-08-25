import artProcess from '../assets/images/art/art-process.jpg'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { BrandIntro } from '../components/sections/BrandIntro'
import { ExperiencePreview } from '../components/sections/ExperiencePreview'
import { Hero } from '../components/sections/Hero'
import { JournalPreview } from '../components/sections/JournalPreview'
import { Practices } from '../components/sections/Practices'
import { instagramUrl } from '../data/content'

export function Home() {
  return (
    <PageShell>
      <Hero />
      <BrandIntro />
      <Practices />
      <ExperiencePreview />
      <JournalPreview />
      <section className="instagram-section" id="instagram">
        <img src={artProcess} alt="An artist adding texture and gold leaf to a painting" loading="lazy" />
        <div className="instagram-overlay" />
        <Reveal className="instagram-copy">
          <p className="eyebrow">Follow the process</p>
          <h2>Behind LANCÉ</h2>
          <p>花、金箔、香氣，以及一個仍在形成中的生活紀錄。</p>
          <a className="text-link light" href={instagramUrl} target="_blank" rel="noreferrer">Follow @lance.living <span aria-hidden="true">↗</span></a>
        </Reveal>
      </section>
    </PageShell>
  )
}
