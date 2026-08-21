import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Navbar.css'

const LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'connections' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <button className="nav__brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="nav__brand-mark">SAK</span>
        <span className="nav__brand-dot" />
      </button>

      <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
        {LINKS.map((l) => (
          <button key={l.id} onClick={() => go(l.id)}>
            {l.label}
          </button>
        ))}
      </nav>

      <button
        className={`nav__burger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
    </motion.header>
  )
}
