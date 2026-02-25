export class UpdateVisitUseCase {
  constructor(visitRepository) {
    this.visitRepository = visitRepository
  }

  async execute(id, data) {
    return await this.visitRepository.updateVisit(id, data)
  }
}
