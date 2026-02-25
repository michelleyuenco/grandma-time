export class UploadVisitPhotoUseCase {
  constructor(photoRepository, visitRepository) {
    this.photoRepository = photoRepository
    this.visitRepository = visitRepository
  }

  async execute(file, visitId) {
    const photoUrl = await this.photoRepository.uploadPhoto(file, visitId)

    const visit = await this.visitRepository.getVisitById(visitId)
    if (visit) {
      const updatedPhotoUrls = [...visit.photoUrls, photoUrl]
      await this.visitRepository.updateVisit(visitId, {
        photoUrls: updatedPhotoUrls,
      })
    }

    return photoUrl
  }
}
