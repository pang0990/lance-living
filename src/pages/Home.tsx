import artProcess from '../assets/images/art/art-process.jpg'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { BrandIntro } from '../components/sections/BrandIntro'
import { ExperiencePreview } from '../components/sections/ExperiencePreview'
import { Hero } from '../components/sections/Hero'
import { JournalPreview } from '../components/sections/JournalPreview'
import { Practices } from '../components/sections/Practices'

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
          <p>Studio notes, materials and moments from a life in the making.</p>
          <span className="text-link light muted-link" title="Official Instagram link to be confirmed">Instagram link coming soon</span>
        </Reveal>
      </section>
    </PageShell>
  )
}
