import { ChannelIcon } from '../common'
import './VisitCard.css'

export function VisitCard({ visit, memberColor, channel, category, onEdit, onDelete }) {
  return (
    <div className="visit-card">
      <div
        className="visit-card__indicator"
        style={{ backgroundColor: memberColor || 'var(--color-primary)' }}
      />

      <div className="visit-card__content">
        <div className="visit-card__header">
          <span className="visit-card__title">{visit.title || 'Untitled'}</span>
          {channel && (
            <span
              className="visit-card__channel"
              style={{
                backgroundColor: `${channel.color}15`,
                color: channel.color,
              }}
            >
              {channel.icon && <span className="visit-card__channel-icon"><ChannelIcon iconId={channel.icon} /></span>}
              {channel.name}
            </span>
          )}
        </div>

        {category && (
          <span
            className="visit-card__category"
            style={{
              backgroundColor: `${category.color}15`,
              color: category.color,
            }}
          >
            {category.name}
          </span>
        )}

        {visit.notes && (
          <p className="visit-card__notes">{visit.notes}</p>
        )}

        {visit.photoUrls && visit.photoUrls.length > 0 && (
          <div className="visit-card__photos">
            {visit.photoUrls.slice(0, 3).map((url, index) => (
              <img
                key={index}
                src={url}
                alt={`Visit photo ${index + 1}`}
                className="visit-card__photo"
              />
            ))}
            {visit.photoUrls.length > 3 && (
              <span className="visit-card__photo-more">
                +{visit.photoUrls.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="visit-card__actions">
        {onEdit && (
          <button
            className="visit-card__action"
            onClick={() => onEdit(visit)}
            aria-label="Edit visit"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
        {onDelete && (
          <button
            className="visit-card__action visit-card__action--danger"
            onClick={() => onDelete(visit.id)}
            aria-label="Delete visit"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
