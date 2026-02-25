import { useState, useEffect, useRef, useMemo } from 'react'
import { DayCell } from './DayCell'
import { useWeekVisits } from '../../hooks/useWeekVisits'
import { useHolidays } from '../../hooks/useHolidays'

// Default region - can be made configurable via context/settings
const DEFAULT_REGION = 'hk'

/**
 * WeekRow component with lazy loading.
 * Uses IntersectionObserver to detect when visible in viewport.
 * Only loads visits data when the week becomes visible.
 */
export function WeekRow({
  week,
  selectedDate,
  memberColorMap,
  channelMap,
  categoryMap,
  onDateSelect,
  scrollContainerRef,
}) {
  const rowRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Calculate week date range
  const { startDate, endDate } = useMemo(() => {
    const days = week.days
    return {
      startDate: days[0].date,
      endDate: days[days.length - 1].date,
    }
  }, [week.days])

  // Lazy load visits for this week
  const { visits, loading, hasLoaded } = useWeekVisits(startDate, endDate, isVisible)

  // Load holidays for this week
  const { getHolidaysForDate } = useHolidays(DEFAULT_REGION, startDate, endDate)

  // Group visits by date with member colors, channel info, and category info
  const visitsByDate = useMemo(() => {
    const map = {}
    visits.forEach((visit) => {
      if (!map[visit.date]) {
        map[visit.date] = []
      }
      map[visit.date].push({
        ...visit,
        memberColor: memberColorMap[visit.familyMemberId],
        channel: channelMap[visit.channelId] || null,
        category: categoryMap[visit.categoryId] || null,
      })
    })
    return map
  }, [visits, memberColorMap, channelMap, categoryMap])

  // Intersection Observer to detect visibility
  useEffect(() => {
    const row = rowRef.current
    const scrollContainer = scrollContainerRef?.current

    if (!row) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      {
        root: scrollContainer || null,
        rootMargin: '100px', // Start loading a bit before visible
        threshold: 0,
      }
    )

    observer.observe(row)

    return () => {
      observer.disconnect()
    }
  }, [scrollContainerRef])

  return (
    <div ref={rowRef} className="calendar-grid__week-row">
      <div
        className={`calendar-grid__month-cell ${
          week.monthLabel ? 'calendar-grid__month-cell--has-label' : ''
        }`}
      >
        {week.monthLabel && (
          <div className="calendar-grid__month-label">
            <span className="calendar-grid__month-name">{week.monthLabel}</span>
            <span className="calendar-grid__month-year">{week.monthYear}</span>
          </div>
        )}
      </div>
      <div className="calendar-grid__days">
        {week.days.map((dayInfo, dayIndex) => (
          <div
            key={dayInfo.date}
            className={`calendar-grid__day-wrapper ${
              week.spansTwoMonths && dayIndex === week.newMonthStartIndex
                ? 'calendar-grid__day-wrapper--month-start'
                : ''
            }`}
          >
            <DayCell
              date={dayInfo.date}
              day={dayInfo.day}
              isCurrentMonth={dayInfo.isCurrentMonth}
              isToday={dayInfo.isToday}
              isSelected={dayInfo.date === selectedDate}
              visits={visitsByDate[dayInfo.date] || []}
              holidays={getHolidaysForDate(dayInfo.date)}
              onSelect={onDateSelect}
              loading={loading && !hasLoaded}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
