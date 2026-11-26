import { EDUCATION } from '../data/content'
import SectionHead from './SectionHead'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="section__inner" data-b="education">
        <SectionHead index="05" label="Education" id="education-title">
          Education
        </SectionHead>

        <dl className="edu__row">
          <div className="edu__cell edu__cell--degree">
            <dt>Degree</dt>
            <dd>{EDUCATION.degree}</dd>
          </div>
          <div className="edu__cell">
            <dt>University</dt>
            <dd>{EDUCATION.school}</dd>
          </div>
          <div className="edu__cell">
            <dt>Location</dt>
            <dd>{EDUCATION.place}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
