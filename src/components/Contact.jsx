import { CONTACT, LINKS } from '../data/content'
import SectionHead from './SectionHead'
import { ArrowUpRight, GitHubMark, LinkedInMark } from './Icons'
import './Contact.css'

const ROWS = [
  { ...LINKS.github, Icon: GitHubMark },
  { ...LINKS.linkedin, Icon: LinkedInMark },
]

export default function Contact() {
  const [first, second] = CONTACT.heading
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="section__inner" data-b="contact">
        <SectionHead index="06" label="Contact" />

        <h2 className="contact__title" id="contact-title">
          <span>{first}</span>
          <span className="o o--red">{second}</span>
        </h2>
        <p className="contact__text">{CONTACT.text}</p>

        <ul className="contact__links">
          {ROWS.map(({ label, href, display, Icon }) => (
            <li key={label}>
              <a
                className="contact__link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${display} (opens in a new tab)`}
              >
                <span className="contact__net">
                  <Icon className="contact__icon" />
                  {label}
                </span>
                <span className="contact__url">{display}</span>
                <ArrowUpRight className="contact__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
