import { ChannelIcon } from '../common'
import './DayCell.css'

export function DayCell({
  date,
  day,
  isCurrentMonth,
  isToday,
  isSelected,
  visits = [],
  holidays = [],
  onSelect,
}) {
  const hasHoliday = holidays.length > 0
  const classes = [
    'day-cell',
    !isCurrentMonth && 'day-cell--other-month',
    isToday && 'day-cell--today',
    isSelected && 'day-cell--selected',
    visits.length > 0 && 'day-cell--has-visits',
    hasHoliday && 'day-cell--holiday',
  ]
    .filter(Boolean)
    .join(' ')

  // Show more badges on larger screens - CSS handles responsive text display
  const maxIndicators = 4
  const visibleVisits = visits.slice(0, maxIndicators)
  const moreCount = visits.length - maxIndicators

  return (
    <button className={classes} onClick={() => onSelect(date)} type="button">
      <div className="day-cell__header">
        <span className="day-cell__number">{day}</span>
        {hasHoliday && (
          <span className="day-cell__holiday" title={holidays.map(h => h.name).join(', ')}>
            {holidays[0].localName || holidays[0].name}
          </span>
        )}
      </div>

      {visits.length > 0 && (
        <div className="day-cell__indicators">
          {visibleVisits.map((visit, index) => {
            // Use category color for background, fall back to channel color, then default
            const categoryColor = visit.category?.color
            const channelColor = visit.channel?.color
            const bgColor = categoryColor || channelColor || '#e5e7eb'
            const textColor = categoryColor || channelColor || '#6b7280'

            return (
              <span
                key={visit.id || index}
                className="day-cell__badge"
                style={{
                  backgroundColor: `${bgColor}20`,
                  borderLeft: `3px solid ${bgColor}`,
                }}
                title={visit.title || 'Untitled'}
              >
                {visit.channel?.icon && (
                  <span className="day-cell__badge-icon" style={{ color: channelColor || textColor }}>
                    <ChannelIcon iconId={visit.channel.icon} />
                  </span>
                )}
                <span className="day-cell__badge-title" style={{ color: textColor }}>
                  {visit.title || 'Untitled'}
                </span>
              </span>
            )
          })}
          {moreCount > 0 && (
            <span className="day-cell__more">+{moreCount}</span>
          )}
        </div>
      )}
    </button>
  )
}
