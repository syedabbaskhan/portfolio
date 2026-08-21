import Reveal from './Reveal'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <Reveal as="p" className="footer__tagline" y={20}>
          Turning ideas into automated, intelligent systems.
        </Reveal>
        <Reveal as="p" className="footer__copy" y={20} delay={0.05}>
          © 2026 Syed Abbas Khan. Built with React &amp; Three.js
        </Reveal>
      </div>
    </footer>
  )
}
