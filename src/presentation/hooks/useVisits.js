import { useState, useEffect, useCallback } from 'react'
import { CreateVisitUseCase } from '../../application/usecases/CreateVisitUseCase'
import { UpdateVisitUseCase } from '../../application/usecases/UpdateVisitUseCase'
import { DeleteVisitUseCase } from '../../application/usecases/DeleteVisitUseCase'
import { SubscribeToVisitsByDateRangeUseCase } from '../../application/usecases/SubscribeToVisitsByDateRangeUseCase'
import { useDependencies } from './useDependencies'

export function useVisits(startDate, endDate) {
  const { visitRepository } = useDependencies()
  const [visits, setVisits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!startDate || !endDate) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    const useCase = new SubscribeToVisitsByDateRangeUseCase(visitRepository)
    const unsubscribe = useCase.execute(startDate, endDate, (data) => {
      setVisits(data)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [startDate, endDate, visitRepository])

  const createVisit = useCallback(async (visitData) => {
    const useCase = new CreateVisitUseCase(visitRepository)
    return await useCase.execute(visitData)
  }, [visitRepository])

  const updateVisit = useCallback(async (id, data) => {
    const useCase = new UpdateVisitUseCase(visitRepository)
    return await useCase.execute(id, data)
  }, [visitRepository])

  const deleteVisit = useCallback(async (id) => {
    const useCase = new DeleteVisitUseCase(visitRepository)
    await useCase.execute(id)
  }, [visitRepository])

  const getVisitsForDate = useCallback(
    (date) => {
      return visits.filter((visit) => visit.date === date)
    },
    [visits]
  )

  return {
    visits,
    loading,
    error,
    createVisit,
    updateVisit,
    deleteVisit,
    getVisitsForDate,
  }
}
