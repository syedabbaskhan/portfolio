import { SKILLS } from '../data/content'
import SectionHead from './SectionHead'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="section__inner" data-b="skills">
        <SectionHead index="04" label="Skills and technologies" id="skills-title">
          Skills &amp; <span className="o">technologies</span>
        </SectionHead>

        <ul className="skills__grid">
          {SKILLS.map((group, i) => {
            const n = String(i + 1).padStart(2, '0')
            return (
              <li key={group.title} className="skills__cell">
                <p className="skills__cat">
                  <span>{n}</span>
                  {group.title}
                </p>
                <ul className="skills__items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="skills__ghost" aria-hidden="true">
                  {n}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
