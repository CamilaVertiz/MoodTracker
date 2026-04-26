import { useState } from 'react'
import { apiClient } from '../../api/client'
import EmotionPicker from './EmotionPicker'
import { getCurrentTime } from '../../utils/date'

export default function EntryForm({ date, onEntryCreated }) {
  const [selectedEmotion, setSelectedEmotion] = useState(null)
  const [note, setNote] = useState('')
  const [time, setTime] = useState(getCurrentTime)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!selectedEmotion || submitting) return

    setSubmitting(true)
    try {
      // Combine date + time into an ISO timestamp
      const occurredAt = `${date}T${time}:00`
      const entry = await apiClient.post('/entries', {
        emotionId: selectedEmotion.id,
        note: note.trim() || null,
        occurredAt,
      })
      onEntryCreated(entry)
      // Reset form
      setSelectedEmotion(null)
      setNote('')
      setTime(getCurrentTime())
    } catch (err) {
      console.error('Failed to create entry:', err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="entry-form">
      <div className="entry-form__title">
        {date}
      </div>

      <form onSubmit={handleSubmit}>
        <EmotionPicker
          selectedEmotion={selectedEmotion}
          onSelect={setSelectedEmotion}
        />

        <textarea
          className="entry-form__note"
          placeholder="Add a note (optional)..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
        />

        <input
          type="time"
          className="entry-form__time-input"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          type="submit"
          className="entry-form__submit"
          disabled={!selectedEmotion || submitting}
        >
          {submitting ? 'Saving...' : 'Save entry'}
        </button>
      </form>
    </div>
  )
}
