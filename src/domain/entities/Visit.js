/**
 * Visit entity representing a content idea to "visit"
 */
export class Visit {
  constructor({
    id = null,
    familyMemberId,
    familyMemberName,
    date,
    title = '',
    channelId = null,
    categoryId = null,
    notes = '',
    photoUrls = [],
    createdAt = null,
    updatedAt = null,
  }) {
    this.id = id
    this.familyMemberId = familyMemberId
    this.familyMemberName = familyMemberName
    this.date = date
    this.title = title
    this.channelId = channelId
    this.categoryId = categoryId
    this.notes = notes
    this.photoUrls = photoUrls
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }

  static create(data) {
    const now = new Date().toISOString()
    return new Visit({
      ...data,
      createdAt: now,
      updatedAt: now,
    })
  }

  toPlainObject() {
    return {
      familyMemberId: this.familyMemberId,
      familyMemberName: this.familyMemberName,
      date: this.date,
      title: this.title,
      channelId: this.channelId,
      categoryId: this.categoryId,
      notes: this.notes,
      photoUrls: this.photoUrls,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    }
  }
}
