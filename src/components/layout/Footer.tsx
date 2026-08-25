import { Link } from 'react-router-dom'
import { instagramUrl } from '../../data/content'

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div>
        <Link to="/" className="footer-mark">LANCÉ <span>Living</span></Link>
        <p>Practice seeing, feeling & creating.</p>
      </div>
      <div className="footer-links" aria-label="Footer navigation">
        <Link to="/about">About</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/journal">Journal</Link>
        <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
      </div>
      <div className="footer-bottom">
        <p>Seeing · Feeling · Creating</p>
        <p>© 2026 LANCÉ Living</p>
      </div>
    </footer>
  )
}
