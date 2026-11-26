# Syed Abbas Khan: Portfolio

React + Vite single-page portfolio. No runtime dependencies beyond React.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Where things live

- `src/data/content.js`: all copy, links and projects. Edit text here.
- `src/lib/buildTimeline.js`: the choreography of the "website build" animation (cursor paths, clicks, what each click reveals, camera scrolls).
- `src/lib/buildEngine.js`: plays the timeline (cursors, typing, reveals). Respects `prefers-reduced-motion`; any scroll/tap/key skips it.
- `src/components/`: one component + stylesheet per section.
- `src/styles/global.css`: design tokens and build-state rules.

The build animation is a visual simulation only. It is not generated live.

## Adding a live demo or repo

Set `repo` (and, if you add one, a `demo` field in `Projects.jsx`) in `content.js`. Links only render when a value exists.
