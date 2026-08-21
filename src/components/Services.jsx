import Reveal from './Reveal'
import './Services.css'

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="5" cy="6" r="2.4" />
        <circle cx="19" cy="6" r="2.4" />
        <circle cx="12" cy="18" r="2.4" />
        <path d="M5 8.4v3.6a2 2 0 0 0 2 2h3M19 8.4v3.6a2 2 0 0 1-2 2h-3" />
      </svg>
    ),
    title: 'n8n Workflow Automation',
    description:
      'Automating business processes end-to-end — connecting apps, APIs, and data into reliable, hands-off workflows.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="5" width="17" height="12" rx="3" />
        <path d="M8 10h.01M12 10h.01M16 10h.01" strokeLinecap="round" />
        <path d="M9 17l-1.5 3M15 17l1.5 3" strokeLinecap="round" />
      </svg>
    ),
    title: 'AI Chatbots & Agents',
    description:
      'LLM-integrated conversational agents using the Groq API — context-aware assistants that understand and act.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="4" width="17" height="13" rx="2.4" />
        <path d="M3.5 8.5h17M8 20h8M12 17v3" strokeLinecap="round" />
        <path d="M6.4 6.2h.01M8.4 6.2h.01" strokeLinecap="round" />
      </svg>
    ),
    title: 'AI-Powered Web Apps',
    description:
      'Full-stack applications built with React, FastAPI, and AI — intelligent products from database to interface.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section services">
      <Reveal as="p" className="section-kicker">// what i do</Reveal>
      <Reveal as="h2" className="section-heading" delay={0.05}>
        Services
      </Reveal>
      <Reveal as="p" className="section-intro" delay={0.1}>
        Ways I can help teams and clients ship automated, intelligent systems.
      </Reveal>

      <div className="services__grid">
        {SERVICES.map((service, i) => (
          <Reveal key={service.title} className="services__card glow-card" delay={0.08 * i}>
            <div className="services__icon" aria-hidden="true">
              {service.icon}
            </div>
            <h3 className="services__title">{service.title}</h3>
            <p className="services__desc">{service.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
