import { PROJECTS } from '../data/content'
import SectionHead from './SectionHead'
import EvidenceDiagram from './EvidenceDiagram'
import { ArrowUpRight } from './Icons'
import './Projects.css'

function Visual({ visual }) {
  return (
    <figure className="proj__visual">
      <div className="proj__frame">
        {visual.type === 'image' ? (
          <img
            className="proj__img"
            src={visual.src}
            width={visual.width}
            height={visual.height}
            alt={visual.alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: visual.position }}
          />
        ) : (
          <EvidenceDiagram />
        )}
      </div>
      <figcaption className="proj__caption">{visual.caption}</figcaption>
    </figure>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="section__inner">
        <div data-b="projects-head">
          <SectionHead index="03" label="Selected projects" id="projects-title">
            Selected <span className="o">projects</span>
          </SectionHead>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((p, i) => (
            <article key={p.id} className={`proj proj--${p.layout}`} data-b={`proj-${i + 1}`}>
              <Visual visual={p.visual} />

              <div className="proj__body">
                <p className="proj__meta">
                  <span className="proj__idx">0{i + 1}</span>
                  <span className="proj__cat">{p.category}</span>
                </p>
                <h3 className="proj__title">{p.title}</h3>

                <div className="proj__desc">
                  {p.description.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {p.note && <p className="proj__note">{p.note}</p>}

                {p.tech.length > 0 && (
                  <ul className="proj__tech" aria-label={`${p.title} technologies`}>
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}

                {p.repo && (
                  <a
                    className="proj__link"
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} on GitHub (opens in a new tab)`}
                  >
                    GitHub repository <ArrowUpRight className="proj__link-icon" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
