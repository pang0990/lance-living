import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { instagramUrl } from '../../data/content'

const navItems = [
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Journal', to: '/journal' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const imageHeader = pathname === '/' || pathname === '/journal'

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className={`site-header ${imageHeader ? 'image-header' : 'light-header'} ${pathname === '/' ? 'home-header' : ''} ${open ? 'menu-open' : ''}`}>
        <Link to="/" className="brand-mark" aria-label="LANCÉ Living home">LANCÉ <span>Living</span></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'active' : ''}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className={open ? 'line line-one open' : 'line line-one'} />
          <span className={open ? 'line line-two open' : 'line line-two'} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.45 }}
                >
                  <Link to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + navItems.length * 0.06, duration: 0.45 }}
              >
                <a href={instagramUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Instagram</a>
              </motion.div>
            </nav>
            <p>Seeing · Feeling · Creating</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
