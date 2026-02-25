/**
 * Auth service interface for authentication providers
 */
export class IAuthService {
  /**
   * Subscribe to auth state changes
   * @param {(user: object | null) => void} callback
   * @returns {function} Unsubscribe function
   */
  onAuthStateChanged(callback) {
    throw new Error('Not implemented')
  }

  /**
   * Sign in with email and password
   * @param {string} email
   * @param {string} password
   * @returns {Promise<object>} Authenticated user
   */
  async signIn(email, password) {
    throw new Error('Not implemented')
  }

  /**
   * Sign up with email and password
   * @param {string} email
   * @param {string} password
   * @returns {Promise<object>} Authenticated user
   */
  async signUp(email, password) {
    throw new Error('Not implemented')
  }

  /**
   * Sign in with Google
   * @returns {Promise<object>} Authenticated user
   */
  async signInWithGoogle() {
    throw new Error('Not implemented')
  }

  /**
   * Sign out
   * @returns {Promise<void>}
   */
  async signOut() {
    throw new Error('Not implemented')
  }
}
