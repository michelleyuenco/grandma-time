/**
 * Holiday repository interface
 * Designed for multi-regional support
 */
export class IHolidayRepository {
  /**
   * Get holidays for a specific region and date range
   * @param {string} region - Region code (e.g., 'hk', 'us')
   * @param {string} startDate - Start date in YYYY-MM-DD format
   * @param {string} endDate - End date in YYYY-MM-DD format
   * @returns {Promise<Holiday[]>}
   */
  async getByDateRange(region, startDate, endDate) {
    throw new Error('Not implemented')
  }

  /**
   * Get holidays for a specific date
   * @param {string} region - Region code
   * @param {string} date - Date in YYYY-MM-DD format
   * @returns {Promise<Holiday[]>}
   */
  async getByDate(region, date) {
    throw new Error('Not implemented')
  }

  /**
   * Get all holidays for a region in a specific year
   * @param {string} region - Region code
   * @param {number} year - Year (e.g., 2025)
   * @returns {Promise<Holiday[]>}
   */
  async getByYear(region, year) {
    throw new Error('Not implemented')
  }

  /**
   * Get list of supported regions
   * @returns {Promise<Array<{code: string, name: string, localName: string}>>}
   */
  async getSupportedRegions() {
    throw new Error('Not implemented')
  }
}
