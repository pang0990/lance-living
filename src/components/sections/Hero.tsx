import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import brandPoster from '../../assets/images/hero/brand-poster.jpg'
import heroDesktop from '../../assets/images/hero/hero-desktop.jpg'

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-picture">
        <source media="(max-width: 639px)" srcSet={brandPoster} />
        <img src={heroDesktop} alt="A quiet interior with flowers, books and objects in soft natural light" fetchPriority="high" />
      </picture>
      <div className="hero-shade" />
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <h1 id="hero-title"><span>LANCÉ</span><em>Living</em></h1>
        <p className="hero-principles">Practice seeing,<br />feeling &amp;<br />creating</p>
        <p className="hero-manifesto">Life is not just lived.<br />It is <em>practiced.</em></p>
        <Link className="text-link light hero-entry" to="/about">Enter LANCÉ <span aria-hidden="true">↗</span></Link>
      </motion.div>
      <p className="hero-signature">Cultural Lifestyle Brand <span>LANCÉ Living</span></p>
      <p className="scroll-cue">Scroll to enter</p>
    </section>
  )
}
