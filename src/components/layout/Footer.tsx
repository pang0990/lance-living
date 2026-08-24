import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div>
        <Link to="/" className="footer-mark">LANCÉ <span>Living</span></Link>
        <p>A cultural space for flowers, scent and art.</p>
      </div>
      <div className="footer-links" aria-label="Footer navigation">
        <Link to="/about">About</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/journal">Journal</Link>
        <span title="Official link to be confirmed">Instagram</span>
        <span title="Official email to be confirmed">Email</span>
      </div>
      <div className="footer-bottom">
        <p>Seeing · Feeling · Creating</p>
        <p>© 2026 LANCÉ Living</p>
      </div>
    </footer>
  )
}
