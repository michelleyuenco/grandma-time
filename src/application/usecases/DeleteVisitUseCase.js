export class DeleteVisitUseCase {
  constructor(visitRepository) {
    this.visitRepository = visitRepository
  }

  async execute(id) {
    await this.visitRepository.deleteVisit(id)
  }
}
