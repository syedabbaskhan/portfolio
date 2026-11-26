import { CURSORS, SCROLLS, DURATION } from './buildTimeline'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t

const EASE = {
  linear: (t) => t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  out: (t) => 1 - Math.pow(1 - t, 3),
  in: (t) => t * t * t,
  // human hand: quick start, long slow approach to the target
  human: (t) => {
    const mj = t * t * t * (10 - 15 * t + 6 * t * t)
    const out = 1 - Math.pow(1 - t, 4)
    return mj * 0.45 + out * 0.55
  },
}

const root$ = (root, name) => Array.from(root.querySelectorAll(`[data-b="${name}"]`))

/** Put every animated block and typed text back to its "not built yet" state. */
export function resetBuild(root) {
  root.querySelectorAll('[data-b]').forEach((el) => el.classList.remove('is-draft', 'is-built', 'bld-hit'))
  root.querySelectorAll('.typed').forEach((el) => el.classList.remove('is-typing'))
  root.querySelectorAll('.typed__live').forEach((el) => {
    el.textContent = ''
  })
}

/**
 * Plays the build sequence. Returns { skip, cancel }.
 *  - root:    the .site element that contains every [data-b] block
 *  - layer:   the overlay element that holds the cursors ([data-cursor])
 *  - reduced: prefers-reduced-motion → no cursor travel, scrolling or typing,
 *             just a short, quiet fade-in of the blocks
 */
export function startBuild({ root, layer, reduced, onStart, onProgress, onDone }) {
  const html = document.documentElement
  const k = reduced ? 0.3 : 1 // time scale (reduced motion plays a much shorter fade)
  const duration = DURATION * k

  resetBuild(root)
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  html.classList.add('is-building')

  const cache = new Map()
  const blocks = (name) => {
    if (!cache.has(name)) cache.set(name, root$(root, name))
    return cache.get(name)
  }

  let raf = 0
  let finished = false
  let t0 = 0
  const timers = new Set()
  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id)
      fn()
    }, ms)
    timers.add(id)
  }

  // ---------- draw-a-frame overlay (like placing a box in a design tool) ----------
  const FRAME_MS = 520
  const frames = new Map()
  const openFrame = (el, id, origin) => {
    if (frames.has(el)) return
    const node = document.createElement('div')
    node.className = `bld-frame bld-frame--${id}`
    node.innerHTML = '<i></i><i></i><i></i><i></i><span class="bld-frame__tag"></span>'
    node.style.opacity = '0'
    layer.appendChild(node)
    frames.set(el, { node, tag: node.lastChild, start: performance.now(), origin })
  }
  const closeFrame = (el) => {
    const f = frames.get(el)
    if (!f) return
    frames.delete(el)
    f.node.classList.add('is-out')
    later(() => f.node.remove(), 450)
  }
  const updateFrames = (now) => {
    frames.forEach((f, el) => {
      const r = el.getBoundingClientRect()
      const e = EASE.out(clamp((now - f.start) / FRAME_MS, 0, 1))
      const left = lerp(f.origin.x, r.left, e)
      const top = lerp(f.origin.y, r.top, e)
      const w = lerp(0, r.width, e)
      const h = lerp(0, r.height, e)
      f.node.style.opacity = '1'
      f.node.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`
      f.node.style.width = `${w.toFixed(1)}px`
      f.node.style.height = `${h.toFixed(1)}px`
      f.tag.textContent = `${Math.round(w)} × ${Math.round(h)}`
    })
  }

  // ---------- block state ----------
  const mark = (name, state) => {
    blocks(name).forEach((el, i) => {
      el.style.setProperty('--i', i)
      Array.from(el.children).forEach((ch, n) => ch.style.setProperty('--ci', n))
      if (state === 'draft') el.classList.add('is-draft')
      else {
        el.classList.add('is-built')
        el.classList.remove('is-draft')
        closeFrame(el)
      }
    })
  }

  // ---------- typing ----------
  const typers = new Map()
  const startTyping = (id, cps, now) => {
    const host = root.querySelector(`[data-type="${id}"]`)
    if (!host) return
    const live = host.querySelector('.typed__live')
    const full = host.querySelector('.typed__ghost').textContent
    if (reduced) {
      live.textContent = full
      return
    }
    // Per-character delays: a steady rhythm with human wobble and a pause after punctuation.
    const base = 1000 / cps
    const cum = []
    let acc = 0
    for (let i = 0; i < full.length; i++) {
      const ch = full[i]
      let d = base * (0.55 + Math.random() * 0.9)
      if (ch === ',' || ch === '.') d += base * 5
      else if (ch === ' ') d += base * 0.25
      acc += d
      cum.push(acc)
    }
    host.classList.add('is-typing')
    typers.set(id, { host, live, full, cum, start: now, idx: 0 })
  }

  const updateTyping = (now) => {
    typers.forEach((ty, id) => {
      const el = now - ty.start
      let idx = ty.idx
      while (idx < ty.cum.length && ty.cum[idx] <= el) idx++
      if (idx !== ty.idx) {
        ty.idx = idx
        ty.live.textContent = ty.full.slice(0, idx)
      }
      if (idx >= ty.cum.length) {
        ty.host.classList.remove('is-typing')
        typers.delete(id)
      }
    })
  }

  // ---------- scheduled events (reveals + typing), tied to cursor clicks ----------
  const events = []
  CURSORS.forEach((c) =>
    c.path.forEach((w) => {
      ;(w.fire || []).forEach(([name, state, delay = 0]) =>
        events.push({ t: (w.t + delay) * k, run: () => mark(name, state) }),
      )
      if (w.type) {
        events.push({ t: (w.t + 100) * k, run: (now) => startTyping(w.type[0], w.type[1], now) })
      }
    }),
  )
  events.sort((a, b) => a.t - b.t)
  let evIdx = 0

  // ---------- cursors ----------
  const vw = () => window.innerWidth
  const vh = () => window.innerHeight
  const resolve = (at) => {
    if (at.v) return { x: at.v[0] * vw(), y: at.v[1] * vh() }
    const el = blocks(at.b)[0]
    if (!el) return { x: vw() / 2, y: vh() / 2 }
    const r = el.getBoundingClientRect()
    return {
      x: clamp(r.left + r.width * at.ax, 24, vw() - 24),
      y: clamp(r.top + r.height * at.ay, 76, vh() - 24),
    }
  }

  const cursors = reduced
    ? []
    : CURSORS.map((c, n) => ({
        def: c,
        el: layer.querySelector(`[data-cursor="${c.id}"]`),
        frozen: [],
        phase: n * 1.7,
        shown: false,
        // every load is a little different: slightly off-centre targets, curve direction and size
        off: c.path.map(() => ({ x: (Math.random() - 0.5) * 12, y: (Math.random() - 0.5) * 8 })),
        sgn: c.path.map(() => (Math.random() < 0.5 ? -1 : 1) * (0.7 + Math.random() * 0.6)),
      })).filter((c) => c.el)

  const ripple = (x, y, id) => {
    const r = document.createElement('span')
    r.className = `bld-ripple bld-ripple--${id}`
    r.style.transform = `translate3d(${x}px, ${y}px, 0)`
    layer.appendChild(r)
    later(() => r.remove(), 700)
  }

  const aim = (c, i) => {
    const w = c.def.path[i]
    const p = resolve(w.at)
    if (!w.at.b) return p
    return { x: p.x + c.off[i].x, y: p.y + c.off[i].y }
  }

  const arrive = (c, i, p) => {
    const w = c.def.path[i]
    c.frozen[i] = p
    if (!w.click) return
    ;(w.fire || []).forEach(([name, state]) => {
      if (state !== 'draft') return
      const el = blocks(name)[0]
      if (el) openFrame(el, c.def.id, p)
    })
    ripple(p.x, p.y, c.def.id)
    c.el.classList.add('is-press')
    later(() => c.el.classList.remove('is-press'), 160)
    if (w.at.b) {
      const target = blocks(w.at.b)[0]
      if (target) {
        target.classList.remove('bld-hit')
        void target.offsetWidth // restart the flash
        target.classList.add('bld-hit')
        later(() => target.classList.remove('bld-hit'), 650)
      }
    }
  }

  const updateCursor = (c, t) => {
    const W = c.def.path
    let i = -1
    for (let n = 0; n < W.length; n++) {
      if (t >= W[n].t) i = n
      else break
    }
    if (i === -1) return
    for (let n = 0; n <= i; n++) if (!c.frozen[n]) arrive(c, n, aim(c, n))

    let pos = c.frozen[i]
    if (i < W.length - 1) {
      const a = W[i]
      const b = W[i + 1]
      const hold = a.click ? 140 : 0
      const p = clamp((t - a.t - hold) / (b.t - a.t - hold), 0, 1)
      if (p > 0) {
        const p0 = c.frozen[i]
        const p1 = aim(c, i + 1)
        const e = (b.ease ? EASE[b.ease] : EASE.human)(p)
        const dx = p1.x - p0.x
        const dy = p1.y - p0.y
        const len = Math.hypot(dx, dy) || 1
        const ux = dx / len
        const uy = dy / len
        let x = lerp(p0.x, p1.x, e)
        let y = lerp(p0.y, p1.y, e)
        // gentle arc, different every load
        const amp = (b.curve ?? 0.1) * len * c.sgn[i] * Math.sin(Math.PI * e)
        x += -uy * amp
        y += ux * amp
        // overshoot the target slightly, then settle back onto it
        if (b.click && len > 160 && b.ease !== 'linear') {
          const q = clamp((p - 0.7) / 0.3, 0, 1)
          const over = Math.min(14, len * 0.03) * Math.sin(Math.PI * q)
          x += ux * over
          y += uy * over
        }
        pos = { x, y }
      }
    }
    // a little hand tremor so it never looks mechanical
    const x = pos.x + Math.sin(t * 0.011 + c.phase) * 0.9 + Math.sin(t * 0.0037 + c.phase * 2) * 1.5
    const y = pos.y + Math.cos(t * 0.009 + c.phase) * 0.9 + Math.cos(t * 0.0041 + c.phase) * 1.2
    if (!c.shown) {
      c.shown = true
      c.el.classList.add('is-on')
    }
    c.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
  }

  // ---------- camera (page scroll) ----------
  const maxScroll = () => Math.max(0, html.scrollHeight - window.innerHeight)
  const scrollTarget = (to) => {
    if (to === 'end') return maxScroll()
    if (typeof to === 'number') return to
    const el = blocks(to.b)[0]
    if (!el) return window.scrollY
    return clamp(el.getBoundingClientRect().top + window.scrollY - (to.offset || 0), 0, maxScroll())
  }
  const scrolls = reduced ? [] : SCROLLS.map((s) => ({ ...s, started: false, done: false, from: 0, y: 0 }))
  const updateScroll = (t) => {
    for (const s of scrolls) {
      if (t < s.t) break
      if (s.done) continue
      if (!s.started) {
        s.started = true
        s.from = window.scrollY
        s.y = scrollTarget(s.to)
      }
      const p = clamp((t - s.t) / s.dur, 0, 1)
      window.scrollTo({ top: lerp(s.from, s.y, EASE.inOut(p)), left: 0, behavior: 'instant' })
      if (p >= 1) s.done = true
    }
  }

  // ---------- main loop ----------
  const frame = (now) => {
    if (finished) return
    const t = (now - t0) / k
    // events use the (scaled) real clock so reduced motion simply plays faster
    const rt = now - t0
    while (evIdx < events.length && events[evIdx].t <= rt) events[evIdx++].run(now)
    updateTyping(now)
    updateFrames(now)
    if (!reduced) {
      updateScroll(t)
      cursors.forEach((c) => updateCursor(c, t))
    }
    onProgress?.(clamp(t / DURATION, 0, 1))
    if (t >= DURATION) finish({})
    else raf = requestAnimationFrame(frame)
  }

  // ---------- finishing ----------
  const onUser = (e) => {
    if (e.target && e.target.closest && e.target.closest('.bld__hud')) return
    if (e.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return
    finish({ keepScroll: true })
  }
  const USER_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  USER_EVENTS.forEach((n) => window.addEventListener(n, onUser, { passive: true }))

  const detach = () => {
    cancelAnimationFrame(raf)
    timers.forEach(clearTimeout)
    timers.clear()
    USER_EVENTS.forEach((n) => window.removeEventListener(n, onUser))
    html.classList.remove('is-building')
    layer.querySelectorAll('.bld-ripple, .bld-frame').forEach((r) => r.remove())
    frames.clear()
    root.querySelectorAll('.bld-hit').forEach((el) => el.classList.remove('bld-hit'))
  }

  function finish({ keepScroll = false } = {}) {
    if (finished) return
    finished = true
    detach()
    root.querySelectorAll('[data-b]').forEach((el) => {
      el.classList.add('is-built')
      el.classList.remove('is-draft')
    })
    root.querySelectorAll('.typed').forEach((el) => el.classList.remove('is-typing'))
    if (!keepScroll) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    onDone?.()
  }

  // Safety net: whatever happens, never leave the page stuck mid-build.
  later(() => finish({}), duration + 2500)

  t0 = performance.now()
  onStart?.()
  raf = requestAnimationFrame(frame)

  return {
    skip: () => finish({}),
    cancel: () => {
      if (finished) return
      finished = true
      detach()
    },
  }
}
