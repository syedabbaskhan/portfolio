import { useEffect, useRef, useState } from 'react'
import './Hero.css'

function useTyping(sequence) {
  const [display, setDisplay] = useState(sequence.map(() => ''))
  useEffect(() => {
    let cancelled = false
    const timers = []
    const runLine = (li, resolve) => {
      const full = sequence[li]
      let ci = 0
      const step = () => {
        if (cancelled) return
        ci++
        setDisplay((prev) => {
          const next = [...prev]
          next[li] = full.slice(0, ci)
          return next
        })
        if (ci < full.length) {
          timers.push(setTimeout(step, 70 + Math.random() * 45))
        } else {
          resolve()
        }
      }
      timers.push(setTimeout(step, 120))
    }
    const chain = sequence.reduce(
      (acc, _, i) => acc.then(() => new Promise((res) => runLine(i, res))),
      Promise.resolve()
    )
    chain.catch(() => {})
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [])
  return display
}

export default function Hero() {
  const vizRef = useRef(null)
  const frame = useRef(0)
  const [name, role] = useTyping(['Syed Abbas Khan', 'AI Developer & AI Student'])
  const [reduced, setReduced] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  // Show the "initializing profile" status only while the page is still
  // loading (assets + fonts). Once ready it collapses away. The timeout is a
  // safety net so the line can never get stuck on.
  useEffect(() => {
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setLoaded(true)
    }
    const settle = () => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(finish).catch(finish)
      } else {
        finish()
      }
    }
    if (document.readyState === 'complete') {
      settle()
    } else {
      window.addEventListener('load', settle, { once: true })
    }
    const fallback = setTimeout(finish, 5000)
    return () => {
      window.removeEventListener('load', settle)
      clearTimeout(fallback)
    }
  }, [])

  const onMove = (e) => {
    if (reduced || !vizRef.current) return
    const nx = (e.clientX / window.innerWidth) * 2 - 1
    const ny = (e.clientY / window.innerHeight) * 2 - 1
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      if (vizRef.current) {
        vizRef.current.style.setProperty('--tiltX', `${(-ny * 6).toFixed(2)}deg`)
        vizRef.current.style.setProperty('--tiltY', `${(nx * 8).toFixed(2)}deg`)
      }
    })
  }

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero" onMouseMove={onMove}>
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__text">
          <p
            className={`hero__eyebrow ${loaded ? 'hero__eyebrow--done' : ''}`}
            aria-hidden={loaded}
          >
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            initializing profile<span className="hero__eyebrow-dots" aria-hidden="true" />
          </p>
          <h1 className="hero__name">
            {name}
            <span className="hero__caret" />
          </h1>
          <h2 className="hero__role">{role}</h2>
          <p className="hero__stack">Machine Learning · FastAPI · React</p>
          <p className="hero__tagline">
            I build AI-powered tools and automations that turn repetitive, manual
            work into systems that run themselves.
          </p>
          <div className="hero__cta">
            <button className="btn btn--primary" onClick={() => scrollTo('projects')}>
              View Projects
            </button>
            <button className="btn btn--ghost" onClick={() => scrollTo('connections')}>
              Contact Me
            </button>
          </div>
        </div>

        <div className="hero__viz" ref={vizRef}>
          <div className="hero__portrait">
            <span className="hero__portrait-glow" aria-hidden="true" />
            <span className="hero__portrait-ring" aria-hidden="true" />
            <div className="hero__portrait-media">
              <img
                className="hero__portrait-img"
                src="/profile.png"
                alt="Syed Abbas Khan"
                loading="eager"
                draggable="false"
              />
            </div>
            <span className="hero__portrait-scan" aria-hidden="true" />
          </div>
        </div>
      </div>

      <button className="hero__scroll" onClick={() => scrollTo('about')} aria-label="Scroll down">
        <span className="hero__scroll-dot" />
        scroll
      </button>
    </section>
  )
}
