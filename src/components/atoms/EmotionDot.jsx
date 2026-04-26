export default function EmotionDot({ color, size = 'sm' }) {
  return (
    <span
      className={`emotion-dot emotion-dot--${size}`}
      style={{ backgroundColor: color }}
    />
  )
}
