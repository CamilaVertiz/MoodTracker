import { useState, useEffect } from 'react'
import { apiClient } from '../api/client'
import { getToday, formatDate } from '../utils/date'
import Navbar from './organisms/Navbar'
import Calendar from './organisms/Calendar'
import EntryForm from './molecules/EntryForm'
import EntryList from './molecules/EntryList'

export default function Dashboard() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const today = getToday()

  useEffect(() => {
    fetchTodayEntries()
  }, [refreshTrigger])

  async function fetchTodayEntries() {
    try {
      const data = await apiClient.get(`/entries?from=${today}&to=${today}`)
      setEntries(data)
    } catch (err) {
      console.error('Failed to fetch today entries:', err)
    } finally {
      setLoading(false)
    }
  }

  function handleEntryCreated() {
    setRefreshTrigger(prev => prev + 1)
  }

  function handleEntryDeleted() {
    setRefreshTrigger(prev => prev + 1)
  }

  const todayDate = new Date()
  const todayLabel = todayDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard__content">
        {entries.length === 0 && !loading ? (
          <div className="dashboard__empty-state">
            <div className="dashboard__empty-state-icon">✨</div>
            <h3 className="dashboard__empty-state-title">Start tracking your mood</h3>
            <p className="dashboard__empty-state-text">
              Add your first entry to see it appear on the calendar
            </p>
            <EntryForm date={today} onEntryCreated={handleEntryCreated} />
          </div>
        ) : (
          <div className="dashboard__grid">
            <div className="dashboard__left-col">
              <EntryForm date={today} onEntryCreated={handleEntryCreated} />
              <EntryList entries={entries} onDelete={handleEntryDeleted} />
            </div>
            <div>
              <Calendar refreshTrigger={refreshTrigger} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
