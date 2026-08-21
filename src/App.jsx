import { useState } from 'react'
import IntroScreen from './components/IntroScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Connections from './components/Connections'
import Footer from './components/Footer'

export default function App() {
  // Intro plays on every load / refresh (no session gating).
  const [showIntro, setShowIntro] = useState(true)

  const handleIntroDone = () => setShowIntro(false)

  return (
    <>
      {showIntro && <IntroScreen onDone={handleIntroDone} />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Connections />
      </main>
      <Footer />
    </>
  )
}
