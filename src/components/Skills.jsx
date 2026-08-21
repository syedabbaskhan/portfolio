import Reveal from './Reveal'
import './Skills.css'

// Hands-on: actually used to ship INSAAF AI + NetPulse.
const PROFICIENT = [
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'Java'],
  },
  {
    title: 'AI & Automation',
    items: ['LLM Integration (Groq API)', 'Prompt Engineering', 'n8n Workflow Automation'],
  },
  {
    title: 'Backend & APIs',
    items: ['FastAPI', 'REST APIs', 'JWT / OAuth2 Auth'],
  },
  {
    title: 'Frontend, Data & Tools',
    items: ['React', 'PostgreSQL / Supabase', 'Git & GitHub'],
  },
]

// Actively growing into as an AI engineer.
const LEARNING = [
  'Machine Learning / Deep Learning',
  'PyTorch / TensorFlow',
  'Vector Databases (Qdrant / Pinecone)',
  'RAG Systems',
  'Data Structures & Algorithms',
  'Docker',
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <Reveal as="p" className="section-kicker">// tech stack</Reveal>
      <Reveal as="h2" className="section-heading" delay={0.05}>
        Skills
      </Reveal>
      <Reveal as="p" className="section-intro" delay={0.1}>
        An honest snapshot — the tools I build with hands-on today, and the ones I'm
        actively growing into as an AI engineer.
      </Reveal>

      <Reveal as="p" className="skills__group-label" delay={0.12}>
        // what i build with
      </Reveal>
      <div className="skills__grid">
        {PROFICIENT.map((group, i) => (
          <Reveal key={group.title} className="skills__card glow-card" delay={0.06 * i}>
            <h3 className="skills__card-title">{group.title}</h3>
            <div className="skills__badges">
              {group.items.map((item) => (
                <span key={item} className="skills__badge">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" className="skills__group-label skills__group-label--learning" delay={0.12}>
        // currently learning
      </Reveal>
      <Reveal className="skills__card skills__card--learning glow-card" delay={0.06}>
        <div className="skills__badges">
          {LEARNING.map((item) => (
            <span key={item} className="skills__badge skills__badge--learning">
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
