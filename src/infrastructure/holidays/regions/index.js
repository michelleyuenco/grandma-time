/**
 * Regional Holiday Data Registry
 *
 * To add a new region:
 * 1. Create a new file (e.g., us.js) with regionInfo and holidays exports
 * 2. Import and add it to the regions object below
 *
 * Each region file should export:
 * - regionInfo: { code, name, localName }
 * - holidays: { [year]: Array<{ date, name, localName, type? }> }
 */

import * as hk from './hk'

// Registry of all supported regions
export const regions = {
  hk,
}

/**
 * Get list of all supported regions
 */
export function getSupportedRegions() {
  return Object.values(regions).map((region) => region.regionInfo)
}

/**
 * Get holidays for a specific region and year
 */
export function getRegionHolidays(regionCode, year) {
  const region = regions[regionCode]
  if (!region) {
    return []
  }
  return region.holidays[year] || []
}

/**
 * Get region info by code
 */
export function getRegionInfo(regionCode) {
  const region = regions[regionCode]
  return region ? region.regionInfo : null
}
