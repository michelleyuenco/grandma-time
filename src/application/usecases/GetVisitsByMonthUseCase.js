export class GetVisitsByMonthUseCase {
  constructor(visitRepository) {
    this.visitRepository = visitRepository
  }

  async execute(year, month) {
    return await this.visitRepository.getVisitsByMonth(year, month)
  }
}
