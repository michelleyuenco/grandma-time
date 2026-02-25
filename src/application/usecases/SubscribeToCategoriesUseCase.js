export class SubscribeToCategoriesUseCase {
  constructor(categoryRepository) {
    this.categoryRepository = categoryRepository
  }

  execute(callback) {
    return this.categoryRepository.subscribe(callback)
  }
}
