import { useNavigate } from 'react-router-dom'
import EmotionDot from '../atoms/EmotionDot'

export default function DayCell({ dayInfo, isToday, entries = [] }) {
  const navigate = useNavigate()
  const { day, isCurrentMonth, dateString } = dayInfo

  // Get unique emotion colors for this day (up to 3)
  const uniqueColors = [...new Set(entries.map(e => e.emotion.color))].slice(0, 3)

  const classes = [
    'calendar__day',
    !isCurrentMonth && 'calendar__day--other-month',
    isToday && 'calendar__day--today',
    entries.length > 0 && 'calendar__day--has-entries',
  ].filter(Boolean).join(' ')

  return (
    <button
      className={classes}
      onClick={() => navigate(`/day/${dateString}`)}
      type="button"
    >
      <span className="calendar__day-number">{day}</span>
      {uniqueColors.length > 0 && (
        <div className="calendar__dots">
          {uniqueColors.map((color, i) => (
            <span
              key={i}
              className="calendar__dot"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}
    </button>
  )
}
