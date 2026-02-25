import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth'
import { auth } from '../firebase'
import { IAuthService } from '../../application/services/IAuthService'

export class FirebaseAuthService extends IAuthService {
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback)
  }

  async signIn(email, password) {
    const result = await signInWithEmailAndPassword(auth, email, password)
    return result.user
  }

  async signUp(email, password) {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    return result.user
  }

  async signInWithGoogle() {
    const provider = new GoogleAuthProvider()
    const result = await signInWithPopup(auth, provider)
    return result.user
  }

  async signOut() {
    await firebaseSignOut(auth)
  }
}
