/**
 * Category repository interface
 */
export class ICategoryRepository {
  /**
   * Get all categories
   * @returns {Promise<Category[]>}
   */
  async getAll() {
    throw new Error('Not implemented')
  }

  /**
   * Get category by ID
   * @param {string} id
   * @returns {Promise<Category|null>}
   */
  async getById(id) {
    throw new Error('Not implemented')
  }

  /**
   * Create a new category
   * @param {Category} category
   * @returns {Promise<Category>}
   */
  async create(category) {
    throw new Error('Not implemented')
  }

  /**
   * Update a category
   * @param {string} id
   * @param {Partial<Category>} data
   * @returns {Promise<Category>}
   */
  async update(id, data) {
    throw new Error('Not implemented')
  }

  /**
   * Delete a category
   * @param {string} id
   * @returns {Promise<void>}
   */
  async delete(id) {
    throw new Error('Not implemented')
  }

  /**
   * Subscribe to real-time updates
   * @param {function} callback
   * @returns {function} Unsubscribe function
   */
  subscribe(callback) {
    throw new Error('Not implemented')
  }
}
