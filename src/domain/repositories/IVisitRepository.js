/**
 * Visit repository interface
 * Implementations should handle persistence to Firestore
 */
export class IVisitRepository {
  /**
   * Get all visits for a specific month
   * @param {number} year
   * @param {number} month (1-12)
   * @returns {Promise<Visit[]>}
   */
  async getVisitsByMonth(year, month) {
    throw new Error('Not implemented')
  }

  /**
   * Get all visits for a specific date
   * @param {string} date - ISO date string (YYYY-MM-DD)
   * @returns {Promise<Visit[]>}
   */
  async getVisitsByDate(date) {
    throw new Error('Not implemented')
  }

  /**
   * Get a single visit by ID
   * @param {string} id
   * @returns {Promise<Visit|null>}
   */
  async getVisitById(id) {
    throw new Error('Not implemented')
  }

  /**
   * Create a new visit
   * @param {Visit} visit
   * @returns {Promise<Visit>}
   */
  async createVisit(visit) {
    throw new Error('Not implemented')
  }

  /**
   * Update an existing visit
   * @param {string} id
   * @param {Partial<Visit>} data
   * @returns {Promise<Visit>}
   */
  async updateVisit(id, data) {
    throw new Error('Not implemented')
  }

  /**
   * Delete a visit
   * @param {string} id
   * @returns {Promise<void>}
   */
  async deleteVisit(id) {
    throw new Error('Not implemented')
  }

  /**
   * Subscribe to real-time updates for a month
   * @param {number} year
   * @param {number} month (1-12)
   * @param {function} callback
   * @returns {function} Unsubscribe function
   */
  subscribeToMonth(year, month, callback) {
    throw new Error('Not implemented')
  }

  /**
   * Subscribe to real-time updates for a date range
   * @param {string} startDate - ISO date string (YYYY-MM-DD)
   * @param {string} endDate - ISO date string (YYYY-MM-DD)
   * @param {function} callback
   * @returns {function} Unsubscribe function
   */
  subscribeToDateRange(startDate, endDate, callback) {
    throw new Error('Not implemented')
  }
}
