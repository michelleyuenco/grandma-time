import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  onSnapshot,
} from 'firebase/firestore'
import { db } from '../firebase'
import { FamilyMember } from '../../domain/entities/FamilyMember'
import { IFamilyMemberRepository } from '../../domain/repositories/IFamilyMemberRepository'

export class FirebaseFamilyMemberRepository extends IFamilyMemberRepository {
  constructor() {
    super()
    this.collectionRef = collection(db, 'familyMembers')
  }

  async getAllMembers() {
    const snapshot = await getDocs(this.collectionRef)
    return snapshot.docs.map(
      (doc) => new FamilyMember({ id: doc.id, ...doc.data() })
    )
  }

  async getMemberById(id) {
    const docRef = doc(this.collectionRef, id)
    const snapshot = await getDoc(docRef)

    if (!snapshot.exists()) {
      return null
    }

    return new FamilyMember({ id: snapshot.id, ...snapshot.data() })
  }

  async getMemberByUid(uid) {
    // First, try direct lookup using UID as document ID (new approach)
    const docRef = doc(this.collectionRef, uid)
    const directSnapshot = await getDoc(docRef)

    if (directSnapshot.exists()) {
      return new FamilyMember({ id: directSnapshot.id, ...directSnapshot.data() })
    }

    // Fall back to query for legacy records with random document IDs
    const q = query(this.collectionRef, where('uid', '==', uid))
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      return null
    }

    const foundDoc = snapshot.docs[0]
    return new FamilyMember({ id: foundDoc.id, ...foundDoc.data() })
  }

  async createMember(member) {
    const data = member.toPlainObject()
    // Use UID as document ID for idempotency - prevents duplicate records
    const docRef = doc(this.collectionRef, data.uid)
    await setDoc(docRef, data)
    return new FamilyMember({ id: docRef.id, ...data })
  }

  /**
   * Atomically gets or creates a member by UID.
   * Uses UID as document ID to prevent race conditions creating duplicates.
   */
  async getOrCreateMember(memberData) {
    const uid = memberData.uid
    if (!uid) {
      throw new Error('UID is required for getOrCreateMember')
    }

    // Use UID as document ID - this makes the operation idempotent
    const docRef = doc(this.collectionRef, uid)
    const snapshot = await getDoc(docRef)

    if (snapshot.exists()) {
      return new FamilyMember({ id: snapshot.id, ...snapshot.data() })
    }

    // Create new member with UID as document ID
    const data = memberData instanceof FamilyMember
      ? memberData.toPlainObject()
      : memberData
    await setDoc(docRef, data)
    return new FamilyMember({ id: docRef.id, ...data })
  }

  async updateMember(id, data) {
    const docRef = doc(this.collectionRef, id)
    await updateDoc(docRef, data)
    return this.getMemberById(id)
  }

  subscribeToMembers(callback) {
    return onSnapshot(this.collectionRef, (snapshot) => {
      const members = snapshot.docs.map(
        (doc) => new FamilyMember({ id: doc.id, ...doc.data() })
      )
      callback(members)
    })
  }
}
