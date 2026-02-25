export class UpdateCategoryUseCase {
  constructor(categoryRepository) {
    this.categoryRepository = categoryRepository
  }

  async execute(id, data) {
    return await this.categoryRepository.update(id, data)
  }
}
