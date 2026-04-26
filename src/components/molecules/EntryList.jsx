import EmotionDot from '../atoms/EmotionDot'
import { apiClient } from '../../api/client'

export default function EntryList({ entries, onDelete }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="entry-list__empty">
        <div className="entry-list__empty-icon">📝</div>
        <div className="entry-list__empty-text">No entries yet for this day</div>
      </div>
    )
  }

  // Sort by time (occurredAt)
  const sorted = [...entries].sort((a, b) =>
    new Date(a.occurredAt) - new Date(b.occurredAt)
  )

  async function handleDelete(id) {
    try {
      await apiClient.delete(`/entries/${id}`)
      onDelete(id)
    } catch (err) {
      console.error('Failed to delete entry:', err)
    }
  }

  function formatTime(isoString) {
    const date = new Date(isoString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  }

  return (
    <div className="entry-list">
      {sorted.map((entry) => (
        <div key={entry.id} className="entry-list__item">
          <div className="entry-list__header">
            <div className="entry-list__emotion-info">
              <EmotionDot color={entry.emotion.color} size="md" />
              <span className="entry-list__emotion-name">{entry.emotion.name}</span>
              <span className="entry-list__time">{formatTime(entry.occurredAt)}</span>
            </div>
            <button
              className="entry-list__delete-btn"
              onClick={() => handleDelete(entry.id)}
              title="Delete entry"
            >
              ✕
            </button>
          </div>
          {entry.note && (
            <div className="entry-list__note">{entry.note}</div>
          )}
        </div>
      ))}
    </div>
  )
}
