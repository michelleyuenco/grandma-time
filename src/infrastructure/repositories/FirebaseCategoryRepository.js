import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore'
import { db } from '../firebase'
import { Category } from '../../domain/entities/Category'
import { ICategoryRepository } from '../../domain/repositories/ICategoryRepository'

export class FirebaseCategoryRepository extends ICategoryRepository {
  constructor() {
    super()
    this.collectionRef = collection(db, 'categories')
  }

  async getAll() {
    const q = query(this.collectionRef, orderBy('name'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(
      (doc) => new Category({ id: doc.id, ...doc.data() })
    )
  }

  async getById(id) {
    const docRef = doc(this.collectionRef, id)
    const snapshot = await getDoc(docRef)

    if (!snapshot.exists()) {
      return null
    }

    return new Category({ id: snapshot.id, ...snapshot.data() })
  }

  async create(category) {
    const data = category.toPlainObject()
    const docRef = await addDoc(this.collectionRef, data)
    return new Category({ id: docRef.id, ...data })
  }

  async update(id, data) {
    const docRef = doc(this.collectionRef, id)
    const updatedData = {
      ...data,
      updatedAt: new Date().toISOString(),
    }
    await updateDoc(docRef, updatedData)
    return this.getById(id)
  }

  async delete(id) {
    const docRef = doc(this.collectionRef, id)
    await deleteDoc(docRef)
  }

  subscribe(callback) {
    const q = query(this.collectionRef, orderBy('name'))
    return onSnapshot(q, (snapshot) => {
      const categories = snapshot.docs.map(
        (doc) => new Category({ id: doc.id, ...doc.data() })
      )
      callback(categories)
    })
  }
}
