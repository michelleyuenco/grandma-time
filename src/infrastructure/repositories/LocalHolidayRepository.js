import { Holiday } from '../../domain/entities'
import { IHolidayRepository } from '../../domain/repositories'
import { getSupportedRegions, getRegionHolidays } from '../holidays/regions'

/**
 * Local implementation of IHolidayRepository
 * Uses static holiday data stored in the application
 */
export class LocalHolidayRepository extends IHolidayRepository {
  /**
   * Get holidays for a specific region and date range
   */
  async getByDateRange(region, startDate, endDate) {
    const startYear = new Date(startDate).getFullYear()
    const endYear = new Date(endDate).getFullYear()

    const holidays = []

    // Collect holidays from all years in the range
    for (let year = startYear; year <= endYear; year++) {
      const yearHolidays = getRegionHolidays(region, year)
      for (const h of yearHolidays) {
        if (h.date >= startDate && h.date <= endDate) {
          holidays.push(
            Holiday.create({
              ...h,
              type: h.type || 'public',
              region,
            })
          )
        }
      }
    }

    return holidays
  }

  /**
   * Get holidays for a specific date
   */
  async getByDate(region, date) {
    const year = new Date(date).getFullYear()
    const yearHolidays = getRegionHolidays(region, year)

    return yearHolidays
      .filter((h) => h.date === date)
      .map((h) =>
        Holiday.create({
          ...h,
          type: h.type || 'public',
          region,
        })
      )
  }

  /**
   * Get all holidays for a region in a specific year
   */
  async getByYear(region, year) {
    const yearHolidays = getRegionHolidays(region, year)

    return yearHolidays.map((h) =>
      Holiday.create({
        ...h,
        type: h.type || 'public',
        region,
      })
    )
  }

  /**
   * Get list of supported regions
   */
  async getSupportedRegions() {
    return getSupportedRegions()
  }
}
