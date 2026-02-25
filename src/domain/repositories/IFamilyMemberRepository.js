/**
 * FamilyMember repository interface
 */
export class IFamilyMemberRepository {
  /**
   * Get all family members
   * @returns {Promise<FamilyMember[]>}
   */
  async getAllMembers() {
    throw new Error('Not implemented')
  }

  /**
   * Get a family member by ID
   * @param {string} id
   * @returns {Promise<FamilyMember|null>}
   */
  async getMemberById(id) {
    throw new Error('Not implemented')
  }

  /**
   * Get a family member by Firebase Auth UID
   * @param {string} uid
   * @returns {Promise<FamilyMember|null>}
   */
  async getMemberByUid(uid) {
    throw new Error('Not implemented')
  }

  /**
   * Create a new family member
   * @param {FamilyMember} member
   * @returns {Promise<FamilyMember>}
   */
  async createMember(member) {
    throw new Error('Not implemented')
  }

  /**
   * Get or create a member by UID
   * @param {FamilyMember|object} memberData
   * @returns {Promise<FamilyMember>}
   */
  async getOrCreateMember(memberData) {
    throw new Error('Not implemented')
  }

  /**
   * Update an existing family member
   * @param {string} id
   * @param {Partial<FamilyMember>} data
   * @returns {Promise<FamilyMember>}
   */
  async updateMember(id, data) {
    throw new Error('Not implemented')
  }

  /**
   * Subscribe to real-time updates
   * @param {function} callback
   * @returns {function} Unsubscribe function
   */
  subscribeToMembers(callback) {
    throw new Error('Not implemented')
  }
}
