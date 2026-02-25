/**
 * Channel repository interface
 */
export class IChannelRepository {
  /**
   * Get all channels
   * @returns {Promise<Channel[]>}
   */
  async getAll() {
    throw new Error('Not implemented')
  }

  /**
   * Get channel by ID
   * @param {string} id
   * @returns {Promise<Channel|null>}
   */
  async getById(id) {
    throw new Error('Not implemented')
  }

  /**
   * Create a new channel
   * @param {Channel} channel
   * @returns {Promise<Channel>}
   */
  async create(channel) {
    throw new Error('Not implemented')
  }

  /**
   * Update a channel
   * @param {string} id
   * @param {Partial<Channel>} data
   * @returns {Promise<Channel>}
   */
  async update(id, data) {
    throw new Error('Not implemented')
  }

  /**
   * Delete a channel
   * @param {string} id
   * @returns {Promise<void>}
   */
  async delete(id) {
    throw new Error('Not implemented')
  }

  /**
   * Subscribe to real-time updates
   * @param {function} callback
   * @returns {function} Unsubscribe function
   */
  subscribe(callback) {
    throw new Error('Not implemented')
  }
}
