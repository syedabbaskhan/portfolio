import { useEffect, useState } from 'react'
import { NAV } from '../data/content'
import './Navbar.css'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // border strengthens once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // highlight the section currently in the middle of the viewport
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // mobile menu: lock page scroll, close on Escape or when the viewport grows
  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 900 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      html.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`} data-b="nav">
      <div className="nav__bar">
        <a className="nav__brand" href="#home" aria-label="Syed Abbas Khan, back to top" onClick={close}>
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__brand-text">S.A.K</span>
        </a>

        <nav id="primary-nav" className="nav__links" aria-label="Primary">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.id} style={{ '--k': i }}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? 'is-active' : undefined}
                  aria-current={active === n.id ? 'true' : undefined}
                  onClick={close}
                >
                  <span className="nav__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
