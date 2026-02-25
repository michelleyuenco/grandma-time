/**
 * Holiday entity representing a public holiday
 */
export class Holiday {
  constructor({
    id = null,
    date,
    name,
    localName = null,
    type = 'public',
    region,
  }) {
    this.id = id || `${region}-${date}`
    this.date = date // Format: YYYY-MM-DD
    this.name = name // English name
    this.localName = localName || name // Local language name
    this.type = type // 'public', 'observance', 'bank'
    this.region = region // Region code (e.g., 'hk', 'us', 'uk')
  }

  static create(data) {
    return new Holiday(data)
  }

  /**
   * Check if this holiday falls on a specific date
   * @param {string} dateString - Date in YYYY-MM-DD format
   * @returns {boolean}
   */
  isOnDate(dateString) {
    return this.date === dateString
  }

  toPlainObject() {
    return {
      id: this.id,
      date: this.date,
      name: this.name,
      localName: this.localName,
      type: this.type,
      region: this.region,
    }
  }
}
