/**
 * Photo repository interface for Firebase Storage operations
 */
export class IPhotoRepository {
  /**
   * Upload a photo for a visit
   * @param {File} file
   * @param {string} visitId
   * @param {(progress: number) => void | null} [onProgress]
   * @returns {Promise<string>} The download URL
   */
  async uploadPhoto(file, visitId, onProgress = null) {
    throw new Error('Not implemented')
  }

  /**
   * Delete a photo
   * @param {string} photoUrl
   * @returns {Promise<void>}
   */
  async deletePhoto(photoUrl) {
    throw new Error('Not implemented')
  }
}
