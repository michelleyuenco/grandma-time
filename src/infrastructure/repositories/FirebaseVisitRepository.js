import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
} from 'firebase/firestore'
import { db } from '../firebase'
import { Visit } from '../../domain/entities/Visit'
import { IVisitRepository } from '../../domain/repositories/IVisitRepository'

export class FirebaseVisitRepository extends IVisitRepository {
  constructor() {
    super()
    this.collectionRef = collection(db, 'visits')
  }

  async getVisitsByMonth(year, month) {
    const startDate = `${year}-${String(month).padStart(2, '0')}-01`
    const lastDay = new Date(year, month, 0).getDate()
    const endDate = `${year}-${String(month).padStart(2, '0')}-${lastDay}`

    const q = query(
      this.collectionRef,
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'asc')
    )

    const snapshot = await getDocs(q)
    return snapshot.docs.map(
      (doc) => new Visit({ id: doc.id, ...doc.data() })
    )
  }

  async getVisitsByDate(date) {
    const q = query(
      this.collectionRef,
      where('date', '==', date),
      orderBy('startTime', 'asc')
    )

    const snapshot = await getDocs(q)
    return snapshot.docs.map(
      (doc) => new Visit({ id: doc.id, ...doc.data() })
    )
  }

  async getVisitById(id) {
    const docRef = doc(this.collectionRef, id)
    const snapshot = await getDoc(docRef)

    if (!snapshot.exists()) {
      return null
    }

    return new Visit({ id: snapshot.id, ...snapshot.data() })
  }

  async createVisit(visit) {
    const data = visit.toPlainObject()
    const docRef = await addDoc(this.collectionRef, data)
    return new Visit({ id: docRef.id, ...data })
  }

  async updateVisit(id, data) {
    const docRef = doc(this.collectionRef, id)
    const updateData = {
      ...data,
      updatedAt: new Date().toISOString(),
    }
    await updateDoc(docRef, updateData)
    return this.getVisitById(id)
  }

  async deleteVisit(id) {
    const docRef = doc(this.collectionRef, id)
    await deleteDoc(docRef)
  }

  subscribeToMonth(year, month, callback) {
    const startDate = `${year}-${String(month).padStart(2, '0')}-01`
    const lastDay = new Date(year, month, 0).getDate()
    const endDate = `${year}-${String(month).padStart(2, '0')}-${lastDay}`

    const q = query(
      this.collectionRef,
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'asc')
    )

    return onSnapshot(q, (snapshot) => {
      const visits = snapshot.docs.map(
        (doc) => new Visit({ id: doc.id, ...doc.data() })
      )
      callback(visits)
    })
  }

  subscribeToDateRange(startDate, endDate, callback) {
    const q = query(
      this.collectionRef,
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'asc')
    )

    return onSnapshot(q, (snapshot) => {
      const visits = snapshot.docs.map(
        (doc) => new Visit({ id: doc.id, ...doc.data() })
      )
      callback(visits)
    })
  }
}
