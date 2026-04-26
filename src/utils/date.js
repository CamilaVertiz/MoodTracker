/**
 * Returns a 6×7 matrix of day objects for a given month/year.
 * Each cell: { date: Date, day: number, isCurrentMonth: boolean, dateString: 'YYYY-MM-DD' }
 */
export function getMonthMatrix(year, month) {
  // month is 0-indexed (0 = January)
  const firstDay = new Date(year, month, 1)
  const startDayOfWeek = firstDay.getDay() // 0=Sun, 6=Sat

  // Start from the Sunday before (or on) the 1st
  const startDate = new Date(year, month, 1 - startDayOfWeek)

  const matrix = []
  let currentDate = new Date(startDate)

  for (let row = 0; row < 6; row++) {
    const week = []
    for (let col = 0; col < 7; col++) {
      const d = new Date(currentDate)
      week.push({
        date: d,
        day: d.getDate(),
        isCurrentMonth: d.getMonth() === month,
        dateString: formatDate(d),
      })
      currentDate.setDate(currentDate.getDate() + 1)
    }
    matrix.push(week)
  }

  return matrix
}

/**
 * Format a Date to 'YYYY-MM-DD'
 */
export function formatDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Format 'YYYY-MM-DD' to a human-readable string like "Saturday, April 26, 2026"
 */
export function formatDateLong(dateString) {
  const date = new Date(dateString + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Get today's date as 'YYYY-MM-DD'
 */
export function getToday() {
  return formatDate(new Date())
}

/**
 * Get the current time as 'HH:MM'
 */
export function getCurrentTime() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

/**
 * Get the first and last day of a month as 'YYYY-MM-DD' strings
 */
export function getMonthRange(year, month) {
  const firstDay = `${year}-${String(month + 1).padStart(2, '0')}-01`
  const lastDate = new Date(year, month + 1, 0).getDate()
  const lastDay = `${year}-${String(month + 1).padStart(2, '0')}-${String(lastDate).padStart(2, '0')}`
  return { from: firstDay, to: lastDay }
}

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export { WEEKDAY_NAMES, MONTH_NAMES }
