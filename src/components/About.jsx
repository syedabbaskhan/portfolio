import Reveal from './Reveal'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <Reveal as="p" className="section-kicker">// about me</Reveal>
      <Reveal as="h2" className="section-heading" delay={0.05}>
        About Me
      </Reveal>

      <div className="about__body">
        <Reveal className="about__col" delay={0.1}>
          <p className="about__lead">
            I'm a <strong>BS Artificial Intelligence</strong> student at{' '}
            <strong>Shifa Tameer-e-Millat University</strong>, Islamabad, currently in my
            4th semester with expected graduation in <strong>2028</strong>.
          </p>
          <p className="about__text">
            My experience spans automated workflows, AI-integrated applications, and
            full-stack systems. I build tools that connect language models, APIs, and
            databases into products that actually get work done.
          </p>
          <p className="about__text">
            I'm skilled in <strong>n8n workflow automation</strong>,{' '}
            <strong>REST API integration</strong>, <strong>LLM integration using the
            Groq API</strong>, and <strong>relational database design</strong>. Right now
            I'm building an AI legal assistance platform and a network monitoring system.
          </p>
        </Reveal>

        <Reveal className="about__side" delay={0.18}>
          <div className="about__panel glow-card">
            <div className="about__panel-row">
              <span className="about__panel-label">Location</span>
              <span className="about__panel-value">Islamabad, Pakistan</span>
            </div>
            <div className="about__panel-row">
              <span className="about__panel-label">Languages</span>
              <span className="about__panel-value">Urdu · English · Pashto</span>
            </div>
            <div className="about__panel-row">
              <span className="about__panel-label">Focus</span>
              <span className="about__panel-value">AI Automation · Full Stack</span>
            </div>
            <div className="about__panel-row">
              <span className="about__panel-label">Status</span>
              <span className="about__panel-value about__panel-value--live">
                <span className="about__live-dot" /> Open to work
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal as="p" className="about__meta" delay={0.24}>
        Based in Islamabad, Pakistan &nbsp;|&nbsp; Languages: Urdu, English, Pashto
      </Reveal>
    </section>
  )
}
