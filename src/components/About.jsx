import { ABOUT } from '../data/content'
import SectionHead from './SectionHead'
import './About.css'

const HIGHLIGHT = /(Artificial Intelligence|Shifa Tameer-e-Millat University)/

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="section__inner" data-b="about">
        <SectionHead index="02" label="About" id="about-title">
          About <span className="o">me</span>
        </SectionHead>

        <div className="about__grid">
          <p className="about__lead">
            {ABOUT.lead.split(HIGHLIGHT).map((part, i) =>
              HIGHLIGHT.test(part) ? (
                <em key={i} className="about__em">
                  {part}
                </em>
              ) : (
                part
              ),
            )}
          </p>

          <div className="about__side">
            <div className="about__item">
              <h3>Interests</h3>
              <p>{ABOUT.interests}</p>
            </div>
            <div className="about__item">
              <h3>How I learn</h3>
              <p>{ABOUT.learning}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
