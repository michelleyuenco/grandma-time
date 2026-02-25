import { useMemo } from 'react'
import { VisitCard } from './VisitCard'
import { Button } from '../common'
import './VisitListPanel.css'

export function VisitListPanel({
  date,
  visits = [],
  members = [],
  channels = [],
  categories = [],
  onAddVisit,
  onEditVisit,
  onDeleteVisit,
  onClose,
}) {
  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }

  const getMemberColor = (memberId) => {
    const member = members.find((m) => m.id === memberId)
    return member?.color || 'var(--color-primary)'
  }

  // Create lookup maps for channels and categories
  const channelMap = useMemo(() => {
    const map = {}
    channels.forEach((channel) => {
      map[channel.id] = channel
    })
    return map
  }, [channels])

  const categoryMap = useMemo(() => {
    const map = {}
    categories.forEach((category) => {
      map[category.id] = category
    })
    return map
  }, [categories])

  if (!date) {
    return (
      <div className="visit-panel visit-panel--empty">
        <p className="visit-panel__hint">Select a day to view ideas</p>
      </div>
    )
  }

  return (
    <div className="visit-panel">
      <div className="visit-panel__header">
        <h2 className="visit-panel__date">{formatDate(date)}</h2>
        <button
          className="visit-panel__close"
          onClick={onClose}
          aria-label="Close panel"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="visit-panel__content">
        {visits.length === 0 ? (
          <div className="visit-panel__no-visits">
            <p>No ideas planned for this day</p>
            <Button onClick={onAddVisit}>Add First Idea</Button>
          </div>
        ) : (
          <div className="visit-panel__list">
            {visits.map((visit) => (
              <VisitCard
                key={visit.id}
                visit={visit}
                memberColor={getMemberColor(visit.familyMemberId)}
                channel={channelMap[visit.channelId] || null}
                category={categoryMap[visit.categoryId] || null}
                onEdit={onEditVisit}
                onDelete={onDeleteVisit}
              />
            ))}
          </div>
        )}
      </div>

      {visits.length > 0 && (
        <div className="visit-panel__footer">
          <Button onClick={onAddVisit} fullWidth>
            Add Idea
          </Button>
        </div>
      )}
    </div>
  )
}
