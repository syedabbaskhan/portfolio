import { useLayoutEffect, useRef } from 'react'
import { SITE } from '../data/content'
import Typed from './Typed'
import { ArrowDown, ArrowUpRight } from './Icons'
import './Hero.css'

// "SYED ABBAS" on the first line, "KHAN" on the second
const NAME_PARTS = SITE.name.split(' ')
const LAST = NAME_PARTS.pop()
const FIRST = NAME_PARTS.join(' ')

/**
 * Sizes the name so its first line fills the column exactly, whichever font ends
 * up rendering (Anton when loaded, a fallback otherwise). Letter-spacing is in em,
 * so the width scales linearly with font-size and one measurement is enough.
 */
function useFitName(ref) {
  useLayoutEffect(() => {
    const host = ref.current
    const probe = host?.querySelector('.hero__line--a')
    if (!host || !probe) return

    let lastWidth = 0
    const fit = () => {
      const avail = host.clientWidth
      if (!avail) return
      const current = parseFloat(getComputedStyle(probe).fontSize)
      const natural = probe.getBoundingClientRect().width
      if (!natural || !current) return
      const next = Math.min(230, Math.max(44, (current * avail) / natural)) * 0.995
      host.style.setProperty('--name-size', `${next.toFixed(2)}px`)
      lastWidth = avail
    }

    fit()
    const ro = new ResizeObserver(() => host.clientWidth !== lastWidth && fit())
    ro.observe(host)
    document.fonts?.ready?.then(fit)
    return () => ro.disconnect()
  }, [ref])
}

export default function Hero() {
  const nameRef = useRef(null)
  useFitName(nameRef)

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__inner">
        <div className="hero__meta" data-b="frame">
          <span>01 / Home</span>
          <span>Islamabad, Pakistan</span>
          <span>BS Artificial Intelligence</span>
        </div>

        <h1 className="hero__name" data-b="name" ref={nameRef}>
          <span className="hero__line hero__line--a">{FIRST}</span>
          <span className="hero__line hero__line--b o">{LAST}</span>
        </h1>

        <div className="hero__copy">
          <p className="hero__role" data-b="role">
            <Typed id="role" text={SITE.role} />
          </p>
          <p className="hero__intro" data-b="intro">
            <Typed id="intro" text={SITE.intro} />
          </p>

          <div className="hero__cta" data-b="cta">
            <a className="btn btn--primary" href="#projects">
              Explore My Work <ArrowDown className="btn__icon" />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Connect With Me <ArrowUpRight className="btn__icon" />
            </a>
          </div>

          <p className="hero__avail" data-b="avail">
            <span className="hero__dot" aria-hidden="true" />
            {SITE.availability}
          </p>
        </div>

        <figure className="hero__portrait" data-b="portrait">
          <div className="hero__portrait-frame">
            <img
              src="/profile.png"
              alt="Portrait of Syed Abbas Khan"
              width="500"
              height="500"
              decoding="async"
              draggable="false"
            />
          </div>
          <figcaption>
            <span>FIG. 01</span>
            <span>Syed Abbas Khan</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
