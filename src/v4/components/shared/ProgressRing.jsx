const SIZE = 52
const STROKE = 5
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ProgressRing({ value, max = 100, color = '#f97316' }) {
  const pct = Math.min(Math.max(value / max, 0), 1)
  const offset = CIRCUMFERENCE * (1 - pct)

  return (
    <svg width={SIZE} height={SIZE} className="progress-ring" style={{ '--ring-circumference': CIRCUMFERENCE }}>
      <circle className="track" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} />
      <circle
        className="fill"
        cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
        stroke={color}
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={offset}
      />
    </svg>
  )
}
