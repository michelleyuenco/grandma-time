import { useState, useEffect, useMemo } from 'react'
import { GetHolidaysForDateRangeUseCase } from '../../application/usecases'
import { useDependencies } from './useDependencies'

// Global cache for holidays by region and year
const holidaysCache = new Map()

/**
 * Hook for fetching holidays within a date range.
 * Uses local static data, so no real-time subscription needed.
 *
 * @param {string} region - Region code (e.g., 'hk')
 * @param {string} startDate - Start date in YYYY-MM-DD format
 * @param {string} endDate - End date in YYYY-MM-DD format
 */
export function useHolidays(region, startDate, endDate) {
  const { holidayRepository } = useDependencies()
  const cacheKey = `${region}_${startDate}_${endDate}`
  const [holidays, setHolidays] = useState(() => holidaysCache.get(cacheKey) || [])
  const [loading, setLoading] = useState(!holidaysCache.has(cacheKey))

  useEffect(() => {
    if (!region || !startDate || !endDate) {
      setHolidays([])
      setLoading(false)
      return
    }

    // Check cache first
    if (holidaysCache.has(cacheKey)) {
      setHolidays(holidaysCache.get(cacheKey))
      setLoading(false)
      return
    }

    setLoading(true)

    const useCase = new GetHolidaysForDateRangeUseCase({ holidayRepository })
    useCase.execute(region, startDate, endDate).then((data) => {
      setHolidays(data)
      holidaysCache.set(cacheKey, data)
      setLoading(false)
    })
  }, [region, startDate, endDate, cacheKey, holidayRepository])

  // Create a map for quick lookup by date
  const holidaysByDate = useMemo(() => {
    const map = new Map()
    for (const holiday of holidays) {
      const existing = map.get(holiday.date) || []
      existing.push(holiday)
      map.set(holiday.date, existing)
    }
    return map
  }, [holidays])

  return {
    holidays,
    holidaysByDate,
    loading,
    getHolidaysForDate: (date) => holidaysByDate.get(date) || [],
  }
}

/**
 * Clear the holidays cache (useful for testing)
 */
export function clearHolidaysCache() {
  holidaysCache.clear()
}
