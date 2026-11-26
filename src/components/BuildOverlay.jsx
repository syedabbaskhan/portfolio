import { useEffect, useRef } from 'react'
import { CURSORS } from '../lib/buildTimeline'
import { startBuild } from '../lib/buildEngine'
import './BuildOverlay.css'

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Cursor({ id, label }) {
  return (
    <div className={`bld-cursor bld-cursor--${id}`} data-cursor={id}>
      <svg className="bld-cursor__arrow" viewBox="0 0 16 22" width="18" height="24" aria-hidden="true">
        <path d="M1.5 1.5v16.2l4.3-4 3.1 7 2.7-1.2-3.1-6.9h6.2z" />
      </svg>
      <span className="bld-cursor__label">{label}</span>
    </div>
  )
}

/**
 * Cursor layer + the small HUD (status, skip).
 * The sequence is a visual simulation: labelled cursors "click" blocks of the page
 * into view. Nothing here is generating the site.
 */
export default function BuildOverlay({ phase, siteRef, onStart, onDone }) {
  const layerRef = useRef(null)
  const barRef = useRef(null)
  const engineRef = useRef(null)
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  // The sequence plays on every page load / refresh.
  useEffect(() => {
    if (phaseRef.current !== 'waiting') return undefined
    let cancelled = false
    let raf1 = 0
    let raf2 = 0

    // Begin once fonts are in (or after 1.5s), so the typography is final when it is "built".
    const fontsReady = document.fonts?.ready
      ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))])
      : Promise.resolve()

    fontsReady.then(() => {
      if (cancelled) return
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (cancelled || !siteRef.current || !layerRef.current) return
          if (barRef.current) barRef.current.style.transform = 'scaleX(0)'
          engineRef.current = startBuild({
            root: siteRef.current,
            layer: layerRef.current,
            reduced: prefersReduced(),
            onStart,
            onProgress: (p) => {
              if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(3)})`
            },
            onDone,
          })
        })
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      engineRef.current?.cancel()
      engineRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`bld bld--${phase}`}>
      <div className="bld__layer" ref={layerRef} aria-hidden="true">
        {CURSORS.map((c) => (
          <Cursor key={c.id} id={c.id} label={c.label} />
        ))}
      </div>

      <div className="bld__hud">
        {phase === 'running' && (
          <>
            <p className="bld__status" role="status">
              <span className="bld__blip" aria-hidden="true" />
              Simulated build · visual only
            </p>
            <button type="button" className="bld__btn" onClick={() => engineRef.current?.skip()}>
              Skip animation
            </button>
          </>
        )}
      </div>

      <div className="bld__bar" aria-hidden="true">
        <i ref={barRef} />
      </div>
    </div>
  )
}
