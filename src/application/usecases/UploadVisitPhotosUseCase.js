export class UploadVisitPhotosUseCase {
  constructor(photoRepository, visitRepository) {
    this.photoRepository = photoRepository
    this.visitRepository = visitRepository
  }

  async execute(files, visitId, { onProgress, onFileComplete, onFileError } = {}) {
    const urls = []
    const errors = []

    for (const file of files) {
      try {
        const url = await this.photoRepository.uploadPhoto(
          file,
          visitId,
          (progress) => {
            if (onProgress) {
              onProgress(file, progress)
            }
          }
        )

        urls.push(url)
        if (onFileComplete) {
          onFileComplete(file, url)
        }
      } catch (error) {
        errors.push({ file, error })
        if (onFileError) {
          onFileError(file, error)
        }
      }
    }

    if (urls.length > 0) {
      const visit = await this.visitRepository.getVisitById(visitId)
      if (visit) {
        await this.visitRepository.updateVisit(visitId, {
          photoUrls: [...visit.photoUrls, ...urls],
        })
      }
    }

    return { urls, errors }
  }
}
