import { Button } from '../common'
import './CalendarHeader.css'

export function CalendarHeader({
  dateRangeLabel,
  onToday,
  isCompact = false,
}) {
  return (
    <header className={`calendar-header ${isCompact ? 'calendar-header--compact' : ''}`}>
      <h1 className="calendar-header__title">
        {dateRangeLabel}
      </h1>

      <Button variant="secondary" size="medium" onClick={onToday}>
        Today
      </Button>
    </header>
  )
}
