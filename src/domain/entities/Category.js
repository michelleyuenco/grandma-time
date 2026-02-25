/**
 * Category entity representing a content category (e.g., Tutorial, Review, Lifestyle)
 */
export class Category {
  constructor({
    id = null,
    name,
    color = '#8b5cf6',
    createdAt = null,
    updatedAt = null,
  }) {
    this.id = id
    this.name = name
    this.color = color
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }

  static create(data) {
    const now = new Date().toISOString()
    return new Category({
      ...data,
      createdAt: now,
      updatedAt: now,
    })
  }

  toPlainObject() {
    return {
      name: this.name,
      color: this.color,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    }
  }
}
