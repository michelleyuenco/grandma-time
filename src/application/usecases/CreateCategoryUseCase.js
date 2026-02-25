import { Category } from '../../domain/entities/Category'

export class CreateCategoryUseCase {
  constructor(categoryRepository) {
    this.categoryRepository = categoryRepository
  }

  async execute(categoryData) {
    const category = Category.create(categoryData)
    return await this.categoryRepository.create(category)
  }
}
