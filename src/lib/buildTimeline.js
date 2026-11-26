// The "website build" choreography.
//
// This is a purely visual simulation: four labelled cursors move around the page
// and "click" the blocks that then fade in. Nothing is being generated live.
//
// Every block on the page that takes part carries a `data-b="<name>"` attribute.
// A waypoint can `fire` a block into the "draft" (dashed wireframe) or "built"
// state at the moment its cursor clicks, so the reveals stay tied to the cursors.
//
// Times are in milliseconds from the start of the sequence.

const B = (b, ax = 0.5, ay = 0.5) => ({ b, ax, ay }) // a point on a block (fractions of its box)
const V = (x, y) => ({ v: [x, y] }) // a point in the viewport (fractions; may be off-screen)

export const DURATION = 8200

export const CURSORS = [
  {
    id: 'design',
    label: 'DESIGN',
    path: [
      { t: 100, at: V(-0.08, 0.16) },
      { t: 600, at: V(0.24, 0.3), click: true, curve: 0.18, ease: 'out', fire: [['grid', 'built']] },
      {
        t: 1050,
        at: B('name', 0.06, 0.35),
        click: true,
        curve: 0.1,
        fire: [['name', 'draft'], ['name', 'built', 620]],
      },
      { t: 1500, at: B('name', 0.78, 0.62), curve: 0.06 },
      { t: 1900, at: B('frame', 0.93, 0.5), click: true, fire: [['frame', 'built']] },
      { t: 2400, at: B('portrait', 0.5, 0.15), curve: 0.2 },
      { t: 3100, at: V(0.55, 0.9), curve: 0.15 },
      {
        t: 4850,
        at: B('proj-1', 0.45, 0.18),
        click: true,
        fire: [['proj-1', 'draft'], ['proj-1', 'built', 620]],
      },
      { t: 5500, at: B('proj-2', 0.7, 0.45), curve: 0.1 },
      {
        t: 6200,
        at: B('skills', 0.2, 0.2),
        click: true,
        fire: [['skills', 'draft'], ['skills', 'built', 620]],
      },
      { t: 7000, at: V(0.4, 0.9), curve: 0.12 },
      { t: 7500, at: V(-0.1, 0.6), ease: 'in' },
    ],
  },
  {
    id: 'frontend',
    label: 'FRONTEND',
    path: [
      { t: 500, at: V(1.08, 0.12) },
      {
        t: 1150,
        at: B('nav', 0.84, 0.5),
        click: true,
        curve: 0.14,
        ease: 'out',
        fire: [['nav', 'draft'], ['nav', 'built', 620]],
      },
      {
        t: 1600,
        at: B('cta', 0.14, 0.5),
        click: true,
        fire: [['cta', 'draft'], ['cta', 'built', 620]],
      },
      { t: 1950, at: B('cta', 0.62, 0.5), click: true, curve: 0.05 },
      {
        t: 2250,
        at: B('portrait', 0.5, 0.55),
        click: true,
        fire: [['portrait', 'draft'], ['portrait', 'built', 620]],
      },
      { t: 2600, at: B('avail', 0.12, 0.5), click: true, fire: [['avail', 'built']] },
      { t: 3200, at: V(0.92, 0.85), curve: 0.18 },
      {
        t: 5150,
        at: B('proj-2', 0.5, 0.25),
        click: true,
        fire: [['proj-2', 'draft'], ['proj-2', 'built', 620]],
      },
      { t: 6000, at: V(0.88, 0.7), curve: 0.12 },
      {
        t: 6800,
        at: B('education', 0.4, 0.35),
        click: true,
        fire: [['education', 'draft'], ['education', 'built', 620]],
      },
      { t: 7300, at: V(1.1, 0.9), ease: 'in' },
    ],
  },
  {
    id: 'content',
    label: 'CONTENT',
    path: [
      { t: 1100, at: V(0.06, 1.1) },
      {
        t: 1650,
        at: B('role', 0.05, 0.5),
        click: true,
        curve: 0.16,
        ease: 'out',
        fire: [['role', 'built']],
        type: ['role', 60],
      },
      { t: 2450, at: B('role', 0.92, 0.5), ease: 'linear' },
      {
        t: 2650,
        at: B('intro', 0.05, 0.12),
        click: true,
        fire: [['intro', 'built']],
        type: ['intro', 170],
      },
      { t: 3600, at: B('intro', 0.9, 0.85), ease: 'linear' },
      {
        t: 4050,
        at: B('about', 0.15, 0.2),
        click: true,
        fire: [['about', 'draft'], ['about', 'built', 620]],
      },
      { t: 5000, at: B('about', 0.6, 0.6), curve: 0.08 },
      { t: 6300, at: V(0.1, 0.85), curve: 0.14 },
      { t: 7100, at: B('footer', 0.5, 0.5), click: true, fire: [['footer', 'built']] },
      { t: 7500, at: V(-0.1, 0.9), ease: 'in' },
    ],
  },
  {
    id: 'system',
    label: 'SYSTEM',
    path: [
      { t: 3300, at: V(1.1, 0.55) },
      { t: 4000, at: V(0.86, 0.62), curve: 0.1 },
      { t: 4700, at: B('projects-head', 0.3, 0.5), click: true, fire: [['projects-head', 'built']] },
      { t: 5200, at: B('proj-1', 0.9, 0.8), curve: 0.1 },
      {
        t: 5550,
        at: B('proj-3', 0.5, 0.3),
        click: true,
        fire: [['proj-3', 'draft'], ['proj-3', 'built', 620]],
      },
      { t: 6200, at: V(0.9, 0.5), curve: 0.12 },
      {
        t: 6950,
        at: B('contact', 0.5, 0.3),
        click: true,
        fire: [['contact', 'draft'], ['contact', 'built', 620]],
      },
      { t: 7400, at: V(1.1, 0.2), ease: 'in' },
    ],
  },
]

// Where the "camera" (the page scroll) is while the blocks are being built.
// `to` is a block name (with a pixel offset), a number (px) or 'end'.
export const SCROLLS = [
  { t: 3650, dur: 750, to: { b: 'about', offset: 84 } },
  { t: 4450, dur: 750, to: { b: 'projects-head', offset: 84 } },
  { t: 5300, dur: 600, to: { b: 'proj-3', offset: 96 } },
  { t: 5900, dur: 680, to: { b: 'skills', offset: 84 } },
  { t: 6600, dur: 600, to: { b: 'contact', offset: 84 } },
  { t: 7250, dur: 650, to: 0 },
]
