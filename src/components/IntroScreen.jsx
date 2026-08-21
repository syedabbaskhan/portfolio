import { useEffect, useRef, useState } from 'react'
import './IntroScreen.css'

/**
 * Canvas 2D "neural core boot" intro. Plays on every page load.
 * One orchestrated moment rather than scattered effects:
 *   0) nodes fade in, staggered
 *   1) nearby nodes weave links and drift — the network "breathes"
 *   2) the whole mesh eases inward and collapses into a single glowing core
 *   3) the core flares and the overlay wipes away to reveal the page
 *
 * Smoothness: uses a pre-rendered glow sprite + additive compositing
 * instead of per-node canvas shadowBlur (which is the usual jank source),
 * a squared-distance link cull, and a short timeline. Respects
 * prefers-reduced-motion and locks scroll while it's up.
 */
export default function IntroScreen({ onDone }) {
  const canvasRef = useRef(null)
  const finishRef = useRef(null)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const ACCENT = '0, 246, 255'

    let width = 0
    let height = 0
    let raf = 0
    let finished = false
    let start = 0
    let nodes = []

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // lock scroll behind the overlay, restore on unmount
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // timeline (ms) — short, since it now plays on every refresh
    const T_FADE = 700 // nodes finish fading in
    const T_WEAVE = 1500 // network drifts/breathes until here
    const T_CONVERGE = 2150 // fully collapsed into the core by here
    const T_END = 2500 // trigger the exit wipe

    const NODE_COUNT = window.innerWidth < 640 ? 40 : 66
    const LINK_DIST = window.innerWidth < 640 ? 118 : 150

    // pre-rendered soft glow sprite (cheap additive bloom, drawn per node)
    const SPR = 48
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = SPR
    const sctx = sprite.getContext('2d')
    const grad = sctx.createRadialGradient(SPR / 2, SPR / 2, 0, SPR / 2, SPR / 2, SPR / 2)
    grad.addColorStop(0, 'rgba(200, 251, 255, 1)')
    grad.addColorStop(0.28, `rgba(${ACCENT}, 0.85)`)
    grad.addColorStop(1, `rgba(${ACCENT}, 0)`)
    sctx.fillStyle = grad
    sctx.fillRect(0, 0, SPR, SPR)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const build = () => {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.3 + Math.random() * 1.9,
        appear: Math.random() * T_FADE,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

    const finish = () => {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      setLeaving(true)
      window.setTimeout(() => onDone?.(), 720)
    }
    finishRef.current = finish

    const frame = (now) => {
      const t = now - start
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2

      // convergence 0 -> 1, eased, across the collapse window
      const conv =
        t < T_WEAVE ? 0 : easeInOut(Math.min(1, (t - T_WEAVE) / (T_CONVERGE - T_WEAVE)))

      // update positions
      for (const n of nodes) {
        if (conv > 0) {
          const pull = 0.06 * conv
          n.x += (cx - n.x) * pull
          n.y += (cy - n.y) * pull
        } else {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }
      }

      const fadeIn = Math.min(1, t / T_FADE)
      // gentle GLOBAL breathing — smooth, not per-link random flicker
      const breathe = 0.5 + 0.5 * Math.sin(now * 0.0016)

      // ---- links (additive) ----
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineWidth = 0.85
      const reach = LINK_DIST * (1 + conv * 1.8)
      const reach2 = reach * reach
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < reach2) {
            const dist = Math.sqrt(d2)
            const prox = 1 - dist / reach
            const alpha = prox * 0.42 * (0.55 + 0.45 * breathe) * fadeIn * (1 - conv * 0.15)
            if (alpha > 0.02) {
              ctx.strokeStyle = `rgba(${ACCENT}, ${alpha})`
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
      }

      // ---- nodes (additive glow sprite — no shadowBlur) ----
      for (const n of nodes) {
        const na = t < n.appear ? 0 : Math.min(1, (t - n.appear) / 480)
        const twinkle = 0.75 + 0.25 * Math.sin(now * 0.004 + n.phase)
        const size = (n.r + conv * 1.4) * 7
        ctx.globalAlpha = Math.min(1, na * twinkle) * (0.85 - conv * 0.12)
        ctx.drawImage(sprite, n.x - size / 2, n.y - size / 2, size, size)
      }
      ctx.globalAlpha = 1

      // ---- glowing core once converging ----
      if (conv > 0) {
        const coreSize = 26 + conv * 150
        ctx.globalAlpha = conv
        ctx.drawImage(sprite, cx - coreSize / 2, cy - coreSize / 2, coreSize, coreSize)

        // bright white center
        ctx.fillStyle = `rgba(236, 253, 255, ${conv})`
        ctx.beginPath()
        ctx.arc(cx, cy, 2 + conv * 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }

      ctx.globalCompositeOperation = 'source-over'

      if (t >= T_END) {
        finish()
        return
      }
      raf = requestAnimationFrame(frame)
    }

    resize()
    build()

    if (prefersReduced) {
      // no motion — hold a brief beat, then reveal
      const id = window.setTimeout(finish, 480)
      return () => {
        window.clearTimeout(id)
        document.body.style.overflow = prevOverflow
      }
    }

    start = performance.now()
    raf = requestAnimationFrame(frame)

    const onResize = () => {
      resize()
      build()
      start = performance.now()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = prevOverflow
    }
  }, [onDone])

  return (
    <div className={`intro ${leaving ? 'intro--leaving' : ''}`}>
      <canvas ref={canvasRef} className="intro__canvas" />
      <div className="intro__label">
        <span className="intro__name">SYED ABBAS KHAN</span>
        <span className="intro__role">initializing neural core…</span>
      </div>
      <button
        className="intro__skip"
        onClick={() => (finishRef.current ? finishRef.current() : onDone?.())}
      >
        skip intro →
      </button>
    </div>
  )
}
