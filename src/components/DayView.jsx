import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiClient } from '../api/client'
import { formatDateLong } from '../utils/date'
import EntryForm from './molecules/EntryForm'
import EntryList from './molecules/EntryList'

export default function DayView() {
  const { date } = useParams()
  const navigate = useNavigate()
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    fetchEntries()
  }, [date, refreshTrigger])

  async function fetchEntries() {
    setLoading(true)
    try {
      const data = await apiClient.get(`/entries?from=${date}&to=${date}`)
      setEntries(data)
    } catch (err) {
      console.error('Failed to fetch entries:', err)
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

  return (
    <div className="day-view">
      <div className="day-view__content">
        <button
          className="day-view__back-btn"
          onClick={() => navigate('/dashboard')}
          type="button"
        >
          ← Back to dashboard
        </button>

        <h1 className="day-view__date-heading">
          {formatDateLong(date)}
        </h1>

        <div className="day-view__entries">
          <EntryForm date={date} onEntryCreated={handleEntryCreated} />
          <EntryList entries={entries} onDelete={handleEntryDeleted} />
        </div>
      </div>
    </div>
  )
}
