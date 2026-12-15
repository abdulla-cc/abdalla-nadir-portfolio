/**
 * Small static topographic motif used behind placeholder icons. Rings are
 * deterministic per `seed`, so every project gets its own "terrain".
 */
export function ContourPattern({ seed = 1, className = '' }: { seed?: number; className?: string }) {
  const rand = (n: number) => {
    const x = Math.sin(seed * 97.13 + n * 13.7) * 43758.5453
    return x - Math.floor(x)
  }
  const cx = 30 + rand(1) * 40
  const cy = 30 + rand(2) * 40
  const rings = Array.from({ length: 9 }, (_, i) => {
    const r = 8 + i * 9
    return { rx: r * (1 + rand(i + 3) * 0.3), ry: r * (0.75 + rand(i + 11) * 0.25), rot: rand(i + 19) * 40 - 20, major: i % 4 === 3 }
  })
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      {rings.map((ring, i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={ring.rx}
          ry={ring.ry}
          transform={`rotate(${ring.rot} ${cx} ${cy})`}
          fill="none"
          stroke={ring.major ? 'var(--sand)' : 'var(--accent)'}
          strokeWidth={ring.major ? 1.6 : 1}
          strokeOpacity={ring.major ? 0.7 : 0.4}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
