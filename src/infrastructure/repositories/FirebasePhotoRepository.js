import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage'
import { storage } from '../firebase'
import { IPhotoRepository } from '../../domain/repositories/IPhotoRepository'
import { compressImage } from '../utils/imageCompression'

export class FirebasePhotoRepository extends IPhotoRepository {
  async uploadPhoto(file, visitId, onProgress = null) {
    // Compress image before upload
    const compressedFile = await compressImage(file, {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      quality: 0.8
    })

    const timestamp = Date.now()
    const fileName = `${timestamp}_${file.name}`
    const photoRef = ref(storage, `visits/${visitId}/photos/${fileName}`)

    return new Promise((resolve, reject) => {
      const uploadTask = uploadBytesResumable(photoRef, compressedFile)

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          )
          if (onProgress) {
            onProgress(progress)
          }
        },
        (error) => {
          reject(error)
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
            resolve(downloadURL)
          } catch (error) {
            reject(error)
          }
        }
      )
    })
  }

  async deletePhoto(photoUrl) {
    const photoRef = ref(storage, photoUrl)
    await deleteObject(photoRef)
  }
}
