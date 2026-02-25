export class SubscribeToVisitsByDateRangeUseCase {
  constructor(visitRepository) {
    this.visitRepository = visitRepository
  }

  execute(startDate, endDate, callback) {
    return this.visitRepository.subscribeToDateRange(startDate, endDate, callback)
  }
}
