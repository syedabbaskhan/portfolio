import { LINKS, SITE } from '../data/content'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" data-b="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__name">{SITE.name}</p>
          <p className="footer__tag">Built with curiosity and code.</p>
        </div>

        <ul className="footer__links" aria-label="Social links">
          {[LINKS.github, LINKS.linkedin].map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
