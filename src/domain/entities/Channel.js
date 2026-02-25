/**
 * Channel entity representing a content distribution channel (e.g., Instagram, Blog)
 */
export class Channel {
  constructor({
    id = null,
    name,
    icon = '',
    color = '#6366f1',
    createdAt = null,
    updatedAt = null,
  }) {
    this.id = id
    this.name = name
    this.icon = icon
    this.color = color
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }

  static create(data) {
    const now = new Date().toISOString()
    return new Channel({
      ...data,
      createdAt: now,
      updatedAt: now,
    })
  }

  toPlainObject() {
    return {
      name: this.name,
      icon: this.icon,
      color: this.color,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    }
  }
}
