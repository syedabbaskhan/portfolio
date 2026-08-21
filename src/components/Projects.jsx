import { useState } from 'react'
import Reveal from './Reveal'
import './Projects.css'

const PROJECTS = [
  {
    hash: 'a1f9c2e',
    title: 'INSAAF AI',
    flagship: true,
    subtitle: 'AI Legal Assistance Platform · Pakistan',
    summary:
      "A web app that helps people understand legal problems in plain Urdu or English — draft a proper bilingual FIR, track their cases, and get AI-guided legal information in the correct Pakistani format.",
    repo: 'https://github.com/syedabbaskhan/insaaf-ai-demo',
    shot: '/insaaf-preview.png',
    tags: ['React', 'FastAPI', 'Groq LLM', 'PostgreSQL', 'JWT Auth'],
    problem:
      "Legal information in Pakistan is hard to access and understand. Most people don't know their basic rights, the correct FIR format, or where to begin with a legal issue — and almost none of it is available in plain Urdu.",
    solution:
      "INSAAF AI is an AI legal-assistance platform (not a lawyer) that explains legal matters in simple language, drafts a complete bilingual FIR in the official Pakistani format, and keeps a user's cases, chats and records organised in one dashboard.",
    flow: [
      'User asks in Urdu or English',
      'FastAPI + Groq LLM process the query',
      'Reply in correct Pakistani legal format',
      'Case Engine files it in the dashboard',
    ],
    result: [
      'Generates a full FIR in English + اردو (Form 24.5(1), CrPC 154) with one-click PDF download.',
      'A from-scratch data-structures engine (BST, heap, hash table, graph) searches and prioritises each user’s real cases — no library shortcuts.',
      'JWT-secured: every case, chat and FIR is scoped to the logged-in user.',
    ],
  },
  {
    hash: 'b7d4e08',
    title: 'NetPulse',
    subtitle: 'Smart Network Monitoring System',
    summary:
      'A full-stack dashboard that monitors your machine and local network in real time — live CPU, RAM and latency, LAN device discovery, and instant alerts — all from real OS data, never mock numbers.',
    repo: 'https://github.com/syedabbaskhan/netpulse',
    shot: '/netpulse-preview.png',
    tags: ['FastAPI', 'React', 'WebSockets', 'SQLite', 'JWT Auth'],
    problem:
      "System and network health stays invisible until something breaks — a device drops offline, latency spikes, or a machine maxes out. Many simple dashboards also fake their data with random numbers, so you can't really trust them.",
    solution:
      'NetPulse reads real operating-system and network state, streams it live to a React dashboard over WebSockets, and raises an alert the moment any metric crosses a safe threshold.',
    flow: [
      'Backend reads real OS + network state',
      'An async loop samples every 15 seconds',
      'Live push to the dashboard over WebSocket',
      'Alerts fire on offline / latency / high load',
    ],
    result: [
      'Live CPU, RAM, disk and network stats via psutil, plus ICMP latency (ping3) and LAN device discovery (nmap).',
      'Real-time WebSocket updates; alerts on device-offline, high latency, or CPU/RAM over 85%.',
      'JWT auth (first user becomes admin), one-click PDF/CSV reports, and graceful fallback when a scan needs elevated permissions.',
    ],
  },
]

// Renders a framed screenshot, but quietly disappears if the image
// isn't present yet — so the live site never shows a broken box.
function ProjectShot({ src, alt }) {
  const [ok, setOk] = useState(true)
  if (!src || !ok) return null
  return (
    <figure className="projects__shot">
      <span className="projects__shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
    </figure>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <Reveal as="p" className="section-kicker">// git log --projects</Reveal>
      <Reveal as="h2" className="section-heading" delay={0.05}>
        Projects
      </Reveal>
      <Reveal as="p" className="section-intro" delay={0.1}>
        A commit history of things I've actually built — the problem each one solves,
        how it works, and what it can do.
      </Reveal>

      <div className="projects__timeline">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} className="projects__row" delay={0.08 * i}>
            <div className="projects__graph" aria-hidden="true">
              <span className="projects__node" />
              {i < PROJECTS.length - 1 && <span className="projects__line" />}
            </div>

            <article
              className={`projects__card glow-card ${
                project.flagship ? 'projects__card--flagship' : ''
              }`}
            >
              <header className="projects__card-head">
                <span className="projects__meta">
                  {project.flagship && <span className="projects__badge">flagship</span>}
                  <span className="projects__hash">commit {project.hash}</span>
                </span>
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
              <p className="projects__summary">{project.summary}</p>

              <div className="projects__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="projects__tag">
                    {tag}
                  </span>
                ))}
              </div>

              {project.shot && (
                <ProjectShot src={project.shot} alt={`${project.title} dashboard preview`} />
              )}

              {(project.problem || project.solution) && (
                <div className="projects__case">
                  {project.problem && (
                    <div className="projects__case-block">
                      <span className="projects__case-label">The problem</span>
                      <p className="projects__case-text">{project.problem}</p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="projects__case-block">
                      <span className="projects__case-label">The solution</span>
                      <p className="projects__case-text">{project.solution}</p>
                    </div>
                  )}
                </div>
              )}

              {project.flow && (
                <div className="projects__flow">
                  <span className="projects__case-label">How it works</span>
                  <ol className="projects__flow-steps">
                    {project.flow.map((step, si) => (
                      <li key={step} className="projects__flow-step">
                        <span className="projects__flow-num">{si + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {project.result && (
                <div className="projects__result">
                  <span className="projects__case-label">
                    {project.flow ? 'What it can do' : 'Highlights'}
                  </span>
                  <ul className="projects__points">
                    {project.result.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
