import { useState, useEffect } from 'react'
import { apiClient } from '../../api/client'
import DayCell from '../molecules/DayCell'
import { getMonthMatrix, getMonthRange, formatDate, WEEKDAY_NAMES, MONTH_NAMES } from '../../utils/date'

export default function Calendar({ refreshTrigger }) {
  const today = formatDate(new Date())
  const [currentDate, setCurrentDate] = useState(new Date())
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(false)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  useEffect(() => {
    fetchEntries()
  }, [year, month, refreshTrigger])

  async function fetchEntries() {
    setLoading(true)
    try {
      const { from, to } = getMonthRange(year, month)
      const data = await apiClient.get(`/entries?from=${from}&to=${to}`)
      setEntries(data)
    } catch (err) {
      console.error('Failed to fetch entries:', err)
    } finally {
      setLoading(false)
    }
  }

  function goToPrevMonth() {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  function goToNextMonth() {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  // Group entries by date string
  const entriesByDate = {}
  entries.forEach(entry => {
    const dateStr = entry.occurredAt.split('T')[0]
    if (!entriesByDate[dateStr]) entriesByDate[dateStr] = []
    entriesByDate[dateStr].push(entry)
  })

  const matrix = getMonthMatrix(year, month)

  return (
    <div className="calendar">
      <div className="calendar__header">
        <h3 className="calendar__title">
          {MONTH_NAMES[month]} {year}
        </h3>
        <div className="calendar__nav">
          <button className="calendar__nav-btn" onClick={goToPrevMonth} type="button">
            ◀
          </button>
          <button className="calendar__nav-btn" onClick={goToNextMonth} type="button">
            ▶
          </button>
        </div>
      </div>

      <div className="calendar__weekdays">
        {WEEKDAY_NAMES.map(d => (
          <div key={d} className="calendar__weekday">{d}</div>
        ))}
      </div>

      <div className="calendar__grid">
        {matrix.flat().map((dayInfo) => (
          <DayCell
            key={dayInfo.dateString}
            dayInfo={dayInfo}
            isToday={dayInfo.dateString === today}
            entries={entriesByDate[dayInfo.dateString] || []}
          />
        ))}
      </div>
    </div>
  )
}
