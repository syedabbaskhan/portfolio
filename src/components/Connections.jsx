import Reveal from './Reveal'
import './Connections.css'

const LINKS = [
  {
    label: 'GitHub',
    handle: '@syedabbaskhan',
    href: 'https://github.com/syedabbaskhan',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.05 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.74 0 3.92-2.34 4.78-4.57 5.03.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    handle: 'Connect professionally',
    href: 'https://www.linkedin.com/in/syed-abbas-khan-2b29492b6',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.98 3.5A2.5 2.5 0 1 1 2.5 6 2.5 2.5 0 0 1 4.98 3.5zM3 8.98h4v12H3zM9.5 8.98h3.83v1.64h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12v6.32h-4v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96v5.7h-4z" />
      </svg>
    ),
  },
  {
    label: 'Fiverr',
    handle: 'Hire me',
    href: 'https://www.fiverr.com/s/NeBbAdp',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M8 21V9.5A2.5 2.5 0 0 1 10.5 7H13" strokeLinecap="round" />
        <path d="M5.5 11.5H13M16 21V11.5" strokeLinecap="round" />
        <circle cx="16" cy="7" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Upwork',
    handle: 'Work with me',
    href: 'https://www.upwork.com/freelancers/~01774d36c2204b486c',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M3 8v5.5a3.5 3.5 0 0 0 6.9.8l.7-2.6c.6 1.3 1.7 2.8 3.6 2.8A3.8 3.8 0 1 0 10.4 11l-.5 1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Email',
    handle: 'syedsautomationsolutions@gmail.com',
    href: 'mailto:syedsautomationsolutions@gmail.com',
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Connections() {
  return (
    <section id="connections" className="section connections">
      <Reveal as="p" className="section-kicker">// let's connect</Reveal>
      <Reveal as="h2" className="section-heading" delay={0.05}>
        Connections
      </Reveal>
      <Reveal as="p" className="section-intro" delay={0.1}>
        Open to freelance work, collaborations, and interesting problems. Reach me anywhere below.
      </Reveal>

      <div className="connections__grid">
        {LINKS.map((link, i) => (
          <Reveal key={link.label} delay={0.06 * i}>
            <a
              className="connections__link glow-card"
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              aria-label={link.label}
            >
              <span className="connections__icon" aria-hidden="true">
                {link.icon}
              </span>
              <span className="connections__text">
                <span className="connections__label">{link.label}</span>
                <span className="connections__handle">{link.handle}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
