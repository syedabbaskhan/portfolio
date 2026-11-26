import './Background.css'

/** Fixed grid + grain layer. It is the first thing the DESIGN cursor "draws". */
export default function Background() {
  return <div className="bg" data-b="grid" aria-hidden="true" />
}
