import { useMemo, useRef, useEffect } from 'react'
import { WeekRow } from './WeekRow'
import './CalendarGrid.css'

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function CalendarGrid({
  calendarDays,
  selectedDate,
  members,
  channels,
  categories,
  onDateSelect,
  onLoadMorePast,
  onLoadMoreFuture,
  weeksBack,
}) {
  const scrollContainerRef = useRef(null)
  const topSentinelRef = useRef(null)
  const bottomSentinelRef = useRef(null)
  const previousWeeksBackRef = useRef(weeksBack)

  // Map member IDs to colors
  const memberColorMap = useMemo(() => {
    const map = {}
    members.forEach((member) => {
      map[member.id] = member.color
    })
    return map
  }, [members])

  // Map channel IDs to channel objects
  const channelMap = useMemo(() => {
    const map = {}
    channels.forEach((channel) => {
      map[channel.id] = channel
    })
    return map
  }, [channels])

  // Map category IDs to category objects
  const categoryMap = useMemo(() => {
    const map = {}
    categories.forEach((category) => {
      map[category.id] = category
    })
    return map
  }, [categories])

  // Group days into weeks with month label info
  const weeks = useMemo(() => {
    const result = []
    for (let i = 0; i < calendarDays.length; i += 7) {
      const weekDays = calendarDays.slice(i, i + 7)

      // Find if this week contains the 1st of a month
      const firstOfMonth = weekDays.find((d) => d.day === 1)
      const isFirstWeek = i === 0

      // Determine month label to show
      let monthLabel = null
      let monthYear = null
      if (firstOfMonth) {
        monthLabel = MONTH_NAMES[firstOfMonth.month - 1]
        monthYear = firstOfMonth.year
      } else if (isFirstWeek) {
        monthLabel = MONTH_NAMES[weekDays[0].month - 1]
        monthYear = weekDays[0].year
      }

      // Check if week spans two months
      const months = [...new Set(weekDays.map((d) => d.month))]
      const spansTwoMonths = months.length > 1

      result.push({
        days: weekDays,
        monthLabel,
        monthYear,
        spansTwoMonths,
        newMonthStartIndex: firstOfMonth ? weekDays.indexOf(firstOfMonth) : -1,
      })
    }
    return result
  }, [calendarDays])

  // Preserve scroll position when loading past weeks
  useEffect(() => {
    if (weeksBack > previousWeeksBackRef.current && scrollContainerRef.current) {
      const weeksAdded = weeksBack - previousWeeksBackRef.current
      // Calculate height of added weeks
      const weekRows = scrollContainerRef.current.querySelectorAll('.calendar-grid__week-row')
      if (weekRows.length > 0) {
        const rowHeight = weekRows[0].offsetHeight
        const gap = 16 // CSS gap value (--spacing-md)
        const scrollAdjustment = weeksAdded * (rowHeight + gap)
        scrollContainerRef.current.scrollTop += scrollAdjustment
      }
    }
    previousWeeksBackRef.current = weeksBack
  }, [weeksBack])

  // Set up IntersectionObserver for infinite scroll
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current
    const topSentinel = topSentinelRef.current
    const bottomSentinel = bottomSentinelRef.current

    if (!scrollContainer || !topSentinel || !bottomSentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === topSentinel && onLoadMorePast) {
              onLoadMorePast()
            }
            if (entry.target === bottomSentinel && onLoadMoreFuture) {
              onLoadMoreFuture()
            }
          }
        })
      },
      {
        root: scrollContainer,
        rootMargin: '50px',
        threshold: 0,
      }
    )

    observer.observe(topSentinel)
    observer.observe(bottomSentinel)

    return () => {
      observer.disconnect()
    }
  }, [onLoadMorePast, onLoadMoreFuture])

  return (
    <div className="calendar-grid">
      <div className="calendar-grid__header">
        <div className="calendar-grid__month-header" />
        <div className="calendar-grid__weekdays">
          {WEEKDAY_NAMES.map((day) => (
            <div key={day} className="calendar-grid__weekday">
              {day}
            </div>
          ))}
        </div>
      </div>

      <div className="calendar-grid__scroll-container" ref={scrollContainerRef}>
        {/* Top sentinel for loading past weeks */}
        <div ref={topSentinelRef} className="calendar-grid__sentinel" />

        <div className="calendar-grid__weeks">
          {weeks.map((week) => (
            <WeekRow
              key={week.days[0].date}
              week={week}
              selectedDate={selectedDate}
              memberColorMap={memberColorMap}
              channelMap={channelMap}
              categoryMap={categoryMap}
              onDateSelect={onDateSelect}
              scrollContainerRef={scrollContainerRef}
            />
          ))}
        </div>

        {/* Bottom sentinel for loading future weeks */}
        <div ref={bottomSentinelRef} className="calendar-grid__sentinel" />
      </div>
    </div>
  )
}
