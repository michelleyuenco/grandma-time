import { useState, useMemo, useCallback } from 'react'

// Helper to format date as YYYY-MM-DD
function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Helper to format date range for display (e.g., "Jan 12 - Feb 15, 2025")
function formatDateRange(startDate, endDate) {
  const start = new Date(startDate)
  const end = new Date(endDate)

  const startMonth = start.toLocaleString('default', { month: 'short' })
  const endMonth = end.toLocaleString('default', { month: 'short' })
  const startDay = start.getDate()
  const endDay = end.getDate()
  const endYear = end.getFullYear()

  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${startMonth} ${startDay} - ${endDay}, ${endYear}`
  }

  if (start.getFullYear() === end.getFullYear()) {
    return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${endYear}`
  }

  return `${startMonth} ${startDay}, ${start.getFullYear()} - ${endMonth} ${endDay}, ${endYear}`
}

export function useCalendar() {
  const [selectedDate, setSelectedDate] = useState(null)
  // Dynamic week range - can be expanded by scrolling
  const [weeksBack, setWeeksBack] = useState(1)      // 1 week before current week
  const [weeksForward, setWeeksForward] = useState(2) // 2 weeks after current week

  // Generate days based on dynamic week range
  // Initial view: 1 week past + current week + 2 weeks future = 4 weeks (28 days)
  const { calendarDays, startDate, endDate, dateRangeLabel } = useMemo(() => {
    const today = new Date()
    const todayStr = formatDate(today)

    // Find Sunday of current week
    const dayOfWeek = today.getDay() // 0=Sun, 6=Sat
    const currentWeekSunday = new Date(today)
    currentWeekSunday.setDate(today.getDate() - dayOfWeek)

    // Start: go back weeksBack weeks from current week's Sunday
    const start = new Date(currentWeekSunday)
    start.setDate(currentWeekSunday.getDate() - (weeksBack * 7))

    // Total days: (weeksBack + 1 + weeksForward) * 7
    const totalWeeks = weeksBack + 1 + weeksForward
    const totalDays = totalWeeks * 7

    const days = []
    for (let i = 0; i < totalDays; i++) {
      const date = new Date(start)
      date.setDate(start.getDate() + i)
      const dateStr = formatDate(date)

      days.push({
        date: dateStr,
        day: date.getDate(),
        isToday: dateStr === todayStr,
        month: date.getMonth() + 1,
        year: date.getFullYear(),
        isCurrentMonth: true
      })
    }

    const startDateStr = formatDate(start)
    const endDateStr = days[days.length - 1].date

    return {
      calendarDays: days,
      startDate: startDateStr,
      endDate: endDateStr,
      dateRangeLabel: formatDateRange(startDateStr, endDateStr)
    }
  }, [weeksBack, weeksForward])

  // Load more past weeks (2 weeks at a time)
  const loadMorePast = useCallback(() => {
    setWeeksBack(prev => prev + 2)
  }, [])

  // Load more future weeks (2 weeks at a time)
  const loadMoreFuture = useCallback(() => {
    setWeeksForward(prev => prev + 2)
  }, [])

  // Reset to default view centered on today
  const goToToday = useCallback(() => {
    setWeeksBack(1)
    setWeeksForward(2)
    const today = new Date()
    const todayStr = formatDate(today)
    setSelectedDate(todayStr)
  }, [])

  const selectDate = useCallback((date) => {
    setSelectedDate(date)
  }, [])

  return {
    calendarDays,
    selectedDate,
    startDate,
    endDate,
    dateRangeLabel,
    weeksBack,
    loadMorePast,
    loadMoreFuture,
    goToToday,
    selectDate,
  }
}
