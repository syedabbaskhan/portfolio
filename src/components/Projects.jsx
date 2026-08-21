import Reveal from './Reveal'
import './Projects.css'

const PROJECTS = [
  {
    hash: 'a1f9c2e',
    title: 'INSAAF AI',
    subtitle: 'AI-Powered Legal Assistance Platform',
    repo: 'https://github.com/syedabbaskhan/insaaf-ai-demo',
    tags: ['React', 'FastAPI', 'Groq API', 'Supabase / PostgreSQL'],
    points: [
      'LLM-integrated workflows that deliver structured legal guidance to users.',
      'Secured REST APIs with JWT authentication and request rate limiting.',
      'Relational database design for case tracking and user history.',
    ],
  },
  {
    hash: 'b7d4e08',
    title: 'NetPulse',
    subtitle: 'Full-Stack Network Monitoring System',
    repo: 'https://github.com/syedabbaskhan/netpulse',
    tags: ['FastAPI', 'React'],
    points: [
      'Backend integrating system-level network scanning with a clean REST API.',
      'Real-time data flow between the dashboard and monitoring services.',
    ],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <Reveal as="p" className="section-kicker">// git log --projects</Reveal>
      <Reveal as="h2" className="section-heading" delay={0.05}>
        Projects
      </Reveal>
      <Reveal as="p" className="section-intro" delay={0.1}>
        A commit history of things I've built — from an AI-powered legal platform to a
        full-stack network monitoring system.
      </Reveal>

      <div className="projects__timeline">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} className="projects__row" delay={0.08 * i}>
            <div className="projects__graph" aria-hidden="true">
              <span className="projects__node" />
              {i < PROJECTS.length - 1 && <span className="projects__line" />}
            </div>

            <article className="projects__card glow-card">
              <header className="projects__card-head">
                <span className="projects__hash">commit {project.hash}</span>
                <a
                  href={project.repo}
                  className="projects__repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                >
                  &lt;/&gt; repo
                </a>
              </header>

              <h3 className="projects__title">{project.title}</h3>
              <p className="projects__subtitle">{project.subtitle}</p>

              <div className="projects__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="projects__tag">
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="projects__points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
