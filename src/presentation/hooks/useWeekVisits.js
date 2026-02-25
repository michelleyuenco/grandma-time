import { useState, useEffect, useRef } from 'react'
import { SubscribeToVisitsByDateRangeUseCase } from '../../application/usecases/SubscribeToVisitsByDateRangeUseCase'
import { useDependencies } from './useDependencies'

// Global cache to persist visits across component unmounts
const visitsCache = new Map()

/**
 * Hook for lazy loading visits for a specific week.
 * Only fetches when enabled (week is visible in viewport).
 * Caches results to avoid re-fetching when scrolling back.
 */
export function useWeekVisits(startDate, endDate, enabled = false) {
  const { visitRepository } = useDependencies()
  const cacheKey = `${startDate}_${endDate}`
  const [visits, setVisits] = useState(() => visitsCache.get(cacheKey) || [])
  const [loading, setLoading] = useState(!visitsCache.has(cacheKey))
  const [hasLoaded, setHasLoaded] = useState(visitsCache.has(cacheKey))
  const unsubscribeRef = useRef(null)

  useEffect(() => {
    // If already loaded from cache, don't re-fetch
    if (hasLoaded) {
      return
    }

    // Only fetch when enabled (visible in viewport)
    if (!enabled || !startDate || !endDate) {
      return
    }

    setLoading(true)

    // Subscribe to real-time updates for this week
    const useCase = new SubscribeToVisitsByDateRangeUseCase(visitRepository)
    unsubscribeRef.current = useCase.execute(startDate, endDate, (data) => {
        setVisits(data)
        visitsCache.set(cacheKey, data)
        setLoading(false)
        setHasLoaded(true)
    })

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current()
        unsubscribeRef.current = null
      }
    }
  }, [startDate, endDate, enabled, hasLoaded, cacheKey, visitRepository])

  // Keep subscription active once loaded (for real-time updates)
  useEffect(() => {
    if (hasLoaded && !unsubscribeRef.current && startDate && endDate) {
      const useCase = new SubscribeToVisitsByDateRangeUseCase(visitRepository)
      unsubscribeRef.current = useCase.execute(startDate, endDate, (data) => {
        setVisits(data)
        visitsCache.set(cacheKey, data)
      })
    }

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current()
        unsubscribeRef.current = null
      }
    }
  }, [hasLoaded, startDate, endDate, cacheKey, visitRepository])

  return {
    visits,
    loading,
    hasLoaded,
  }
}

/**
 * Clear the visits cache (useful for testing or logout)
 */
export function clearVisitsCache() {
  visitsCache.clear()
}
