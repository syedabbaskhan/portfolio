import { useRef, useState } from 'react'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BuildOverlay from './components/BuildOverlay'

// phase: 'waiting' (dark screen, fonts loading) → 'running' (build sequence) → 'done'.
// Visitors who prefer reduced motion skip the sequence and get the finished site at once.
const initialPhase = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'waiting'

export default function App() {
  const siteRef = useRef(null)
  const [phase, setPhase] = useState(initialPhase)

  return (
    <div className="site" data-build={phase} ref={siteRef}>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BuildOverlay
        phase={phase}
        siteRef={siteRef}
        onStart={() => setPhase('running')}
        onDone={() => setPhase('done')}
      />
    </div>
  )
}
