import { useState, useCallback, useRef } from 'react'
import { UploadVisitPhotoUseCase } from '../../application/usecases/UploadVisitPhotoUseCase'
import { UploadVisitPhotosUseCase } from '../../application/usecases/UploadVisitPhotosUseCase'
import { useDependencies } from './useDependencies'

// Upload status constants
export const UPLOAD_STATUS = {
  PENDING: 'pending',
  UPLOADING: 'uploading',
  COMPLETED: 'completed',
  ERROR: 'error'
}

export function usePhotoUpload() {
  const { photoRepository, visitRepository } = useDependencies()
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState(null)
  // Map of fileId -> { progress: number, status: string, fileName: string, error?: string }
  const [uploadProgress, setUploadProgress] = useState(new Map())
  const fileIdCounter = useRef(0)

  // Generate unique ID for tracking
  const generateFileId = useCallback(() => {
    return `file_${fileIdCounter.current++}`
  }, [])

  // Initialize progress tracking for files and return file IDs
  const initializeProgress = useCallback((files) => {
    const progressMap = new Map()
    const fileIds = []

    for (const file of files) {
      const fileId = generateFileId()
      fileIds.push({ fileId, file })
      progressMap.set(fileId, {
        progress: 0,
        status: UPLOAD_STATUS.PENDING,
        fileName: file.name
      })
    }

    setUploadProgress(progressMap)
    return fileIds
  }, [generateFileId])

  // Update progress for a specific file
  const updateFileProgress = useCallback((fileId, updates) => {
    setUploadProgress(prev => {
      const newMap = new Map(prev)
      const current = newMap.get(fileId) || {}
      newMap.set(fileId, { ...current, ...updates })
      return newMap
    })
  }, [])

  // Reset progress state
  const resetProgress = useCallback(() => {
    setUploadProgress(new Map())
    fileIdCounter.current = 0
  }, [])

  const upload = useCallback(async (file, visitId) => {
    setUploading(true)
    setError(null)

    try {
      const useCase = new UploadVisitPhotoUseCase(photoRepository, visitRepository)
      const url = await useCase.execute(file, visitId)
      setUploading(false)
      return url
    } catch (err) {
      setError(err.message)
      setUploading(false)
      throw err
    }
  }, [photoRepository, visitRepository])

  const uploadMultiple = useCallback(async (files, visitId) => {
    setUploading(true)
    setError(null)

    // Initialize progress tracking
    const filesWithIds = initializeProgress(files)
    const fileIdsByFile = new Map(filesWithIds.map(({ fileId, file }) => [file, fileId]))

    for (const { fileId } of filesWithIds) {
      updateFileProgress(fileId, {
        status: UPLOAD_STATUS.UPLOADING,
        progress: 0
      })
    }

    try {
      const useCase = new UploadVisitPhotosUseCase(photoRepository, visitRepository)
      const { urls, errors } = await useCase.execute(
        filesWithIds.map(({ file }) => file),
        visitId,
        {
          onProgress: (file, progress) => {
            const fileId = fileIdsByFile.get(file)
            if (!fileId) return
            updateFileProgress(fileId, { status: UPLOAD_STATUS.UPLOADING, progress })
          },
          onFileComplete: (file) => {
            const fileId = fileIdsByFile.get(file)
            if (!fileId) return
            updateFileProgress(fileId, {
              status: UPLOAD_STATUS.COMPLETED,
              progress: 100
            })
          },
          onFileError: (file, fileError) => {
            const fileId = fileIdsByFile.get(file)
            if (!fileId) return
            updateFileProgress(fileId, {
              status: UPLOAD_STATUS.ERROR,
              error: fileError.message
            })
          },
        }
      )

      setUploading(false)

      if (errors.length > 0) {
        setError(`${errors.length} file(s) failed to upload`)
      }

      return urls
    } catch (err) {
      setError(err.message)
      setUploading(false)
      throw err
    }
  }, [initializeProgress, updateFileProgress, photoRepository, visitRepository])

  return {
    upload,
    uploadMultiple,
    uploading,
    error,
    uploadProgress,
    resetProgress
  }
}
