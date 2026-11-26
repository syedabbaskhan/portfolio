/**
 * Custom illustration for EvidenceChain AI (the project has no screenshot).
 * It is a schematic of the topics the project explores, not a real UI or output.
 */
export default function EvidenceDiagram() {
  const heat = [
    [0.15, 0.5, 0.25, 0.8],
    [0.6, 0.2, 0.9, 0.35],
  ]

  return (
    <svg
      className="ec"
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Conceptual diagram: an image is examined with Error Level Analysis, EXIF metadata inspection and SHA-256 hashing, feeding evidence custody records and a PDF report."
    >
      <defs>
        <pattern id="ec-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
        <marker id="ec-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="rgba(255,255,255,0.5)" />
        </marker>
        <marker id="ec-arrow-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="#ff3131" />
        </marker>
      </defs>

      <rect width="640" height="400" fill="#0b0b0b" />
      <rect width="640" height="400" fill="url(#ec-grid)" />

      {/* connectors */}
      <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" markerEnd="url(#ec-arrow)">
        <path d="M160 200H205V98H250" />
        <path d="M160 200H250" />
        <path d="M160 200H205V302H250" />
      </g>
      <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1">
        <path d="M420 98H455V302" />
        <path d="M420 200H455" />
        <path d="M420 302H455" />
      </g>
      <path d="M455 150H490" fill="none" stroke="rgba(255,255,255,0.28)" markerEnd="url(#ec-arrow)" />
      <path d="M550 178V222" fill="none" stroke="#ff3131" strokeWidth="1.5" markerEnd="url(#ec-arrow-red)" />

      {/* source image */}
      <g>
        <rect x="40.5" y="130.5" width="120" height="140" fill="#101010" stroke="rgba(255,255,255,0.35)" />
        <path d="M40.5 250.5L84 205l24 24 22-30 30.5 40" fill="none" stroke="rgba(255,255,255,0.35)" />
        <circle cx="126" cy="162" r="9" fill="none" stroke="rgba(255,255,255,0.35)" />
        <path d="M40 130L52 130M40 130L40 142M160 270L148 270M160 270L160 258" stroke="#ff3131" strokeWidth="2" />
        <text x="40" y="294" className="ec__label">IMAGE</text>
      </g>

      {/* analysis modules */}
      <g>
        <rect x="250.5" y="70.5" width="170" height="56" fill="#101010" stroke="rgba(255,255,255,0.28)" />
        <rect x="250" y="70" width="3" height="57" fill="#ff3131" />
        <text x="266" y="94" className="ec__title">ELA</text>
        <text x="266" y="112" className="ec__sub">ERROR LEVEL ANALYSIS</text>
        {heat.map((row, r) =>
          row.map((o, c) => (
            <rect key={`${r}-${c}`} x={372 + c * 10} y={80 + r * 10} width="8" height="8" fill="#ff3131" opacity={o} />
          )),
        )}
      </g>
      <g>
        <rect x="250.5" y="172.5" width="170" height="56" fill="#101010" stroke="rgba(255,255,255,0.28)" />
        <rect x="250" y="172" width="3" height="57" fill="#ff3131" />
        <text x="266" y="196" className="ec__title">EXIF</text>
        <text x="266" y="214" className="ec__sub">METADATA INSPECTION</text>
      </g>
      <g>
        <rect x="250.5" y="274.5" width="170" height="56" fill="#101010" stroke="rgba(255,255,255,0.28)" />
        <rect x="250" y="274" width="3" height="57" fill="#ff3131" />
        <text x="266" y="298" className="ec__title">SHA-256</text>
        <text x="266" y="316" className="ec__sub">HASHING</text>
      </g>

      {/* records + report */}
      <g>
        <rect x="490.5" y="122.5" width="120" height="56" fill="#101010" stroke="rgba(255,255,255,0.28)" />
        <text x="504" y="146" className="ec__title">CUSTODY</text>
        <text x="504" y="164" className="ec__sub">RECORDS</text>
      </g>
      <g>
        <rect x="490.5" y="222.5" width="120" height="56" fill="#101010" stroke="#ff3131" />
        <text x="504" y="246" className="ec__title">PDF</text>
        <text x="504" y="264" className="ec__sub">REPORT</text>
      </g>
    </svg>
  )
}
