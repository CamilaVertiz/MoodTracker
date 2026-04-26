import { useState, useEffect } from 'react'
import { apiClient } from '../../api/client'
import { CUSTOM_EMOTION_COLORS } from '../../utils/emotions'

export default function EmotionPicker({ selectedEmotion, onSelect }) {
  const [emotions, setEmotions] = useState([])
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customName, setCustomName] = useState('')
  const [customColor, setCustomColor] = useState(CUSTOM_EMOTION_COLORS[0])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadEmotions()
  }, [])

  async function loadEmotions() {
    try {
      const data = await apiClient.get('/emotions')
      setEmotions(data)
    } catch (err) {
      console.error('Failed to load emotions:', err)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddCustom(e) {
    e.preventDefault()
    if (!customName.trim()) return

    try {
      const newEmotion = await apiClient.post('/emotions', {
        name: customName.trim(),
        color: customColor,
      })
      setEmotions(prev => [...prev, newEmotion])
      setCustomName('')
      setShowCustomForm(false)
    } catch (err) {
      console.error('Failed to create emotion:', err)
    }
  }

  if (loading) {
    return <div className="animate-pulse emotion-picker__loading">Loading emotions...</div>
  }

  return (
    <div className="emotion-picker">
      <div className="emotion-picker__list">
        {emotions.map((emotion) => (
          <button
            key={emotion.id}
            type="button"
            className={`emotion-picker__emotion ${selectedEmotion?.id === emotion.id ? 'emotion-picker__emotion--selected' : ''}`}
            style={selectedEmotion?.id === emotion.id ? {
              backgroundColor: emotion.color,
              color: '#fff',
              borderColor: emotion.color,
            } : {
              backgroundColor: `${emotion.color}22`,
            }}
            onClick={() => onSelect(emotion)}
          >
            {selectedEmotion?.id === emotion.id && (
              <span className="emotion-picker__selected-dot" />
            )}
            {emotion.name}
          </button>
        ))}

        <button
          type="button"
          className="emotion-picker__add-btn"
          onClick={() => setShowCustomForm(!showCustomForm)}
        >
          <span className="emotion-picker__add-icon">+</span> Add custom
        </button>
      </div>

      {showCustomForm && (
        <div className="emotion-picker__custom-form">
          <input
            type="text"
            className="input"
            placeholder="Emotion name..."
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            autoFocus
          />
          <div className="emotion-picker__color-swatches">
            {CUSTOM_EMOTION_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                className={`emotion-picker__swatch ${customColor === color ? 'emotion-picker__swatch--selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setCustomColor(color)}
              />
            ))}
          </div>
          <div className="emotion-picker__form-actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={handleAddCustom}>
              Save
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => { setShowCustomForm(false); setCustomName('') }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
