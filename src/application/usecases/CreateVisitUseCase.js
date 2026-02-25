import { Visit } from '../../domain/entities/Visit'

export class CreateVisitUseCase {
  constructor(visitRepository) {
    this.visitRepository = visitRepository
  }

  async execute(visitData) {
    const visit = Visit.create(visitData)
    return await this.visitRepository.createVisit(visit)
  }
}
