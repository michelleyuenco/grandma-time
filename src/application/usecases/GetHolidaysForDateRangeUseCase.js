/**
 * Use case for fetching holidays within a date range
 */
export class GetHolidaysForDateRangeUseCase {
  constructor({ holidayRepository }) {
    this.holidayRepository = holidayRepository
  }

  /**
   * Execute the use case
   * @param {string} region - Region code (e.g., 'hk')
   * @param {string} startDate - Start date in YYYY-MM-DD format
   * @param {string} endDate - End date in YYYY-MM-DD format
   * @returns {Promise<Holiday[]>}
   */
  async execute(region, startDate, endDate) {
    return this.holidayRepository.getByDateRange(region, startDate, endDate)
  }
}
