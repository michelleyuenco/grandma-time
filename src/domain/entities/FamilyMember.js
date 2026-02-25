/**
 * FamilyMember entity representing a family member who can visit
 */
export class FamilyMember {
  constructor({
    id = null,
    uid,
    name,
    email,
    avatarUrl = null,
    relationship = '',
    color = '#2563eb',
    createdAt = null,
  }) {
    this.id = id
    this.uid = uid
    this.name = name
    this.email = email
    this.avatarUrl = avatarUrl
    this.relationship = relationship
    this.color = color
    this.createdAt = createdAt
  }

  static create(data) {
    return new FamilyMember({
      ...data,
      createdAt: new Date().toISOString(),
    })
  }

  toPlainObject() {
    return {
      uid: this.uid,
      name: this.name,
      email: this.email,
      avatarUrl: this.avatarUrl,
      relationship: this.relationship,
      color: this.color,
      createdAt: this.createdAt,
    }
  }
}

/**
 * Predefined member colors for visual distinction
 */
export const MEMBER_COLORS = [
  '#2563eb', // Blue
  '#059669', // Green
  '#d97706', // Amber
  '#7c3aed', // Purple
  '#dc2626', // Red
  '#0891b2', // Cyan
  '#c026d3', // Fuchsia
  '#65a30d', // Lime
]
