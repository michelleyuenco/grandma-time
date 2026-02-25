import { UPLOAD_STATUS } from '../../hooks/usePhotoUpload'
import './PhotoThumbnail.css'

export function PhotoThumbnail({
  src,
  alt,
  onRemove,
  uploadState = null,
  showRemove = true
}) {
  const isPending = uploadState?.status === UPLOAD_STATUS.PENDING
  const isUploading = uploadState?.status === UPLOAD_STATUS.UPLOADING
  const isCompleted = uploadState?.status === UPLOAD_STATUS.COMPLETED
  const isError = uploadState?.status === UPLOAD_STATUS.ERROR
  const progress = uploadState?.progress || 0

  return (
    <div className={`photo-thumbnail ${isError ? 'photo-thumbnail--error' : ''}`}>
      <img src={src} alt={alt} className="photo-thumbnail__image" />

      {/* Progress overlay for pending/uploading states */}
      {(isPending || isUploading) && (
        <div className="photo-thumbnail__overlay">
          <div className="photo-thumbnail__progress-ring">
            <svg viewBox="0 0 36 36" className="photo-thumbnail__progress-svg">
              {/* Background circle */}
              <circle
                className="photo-thumbnail__progress-bg"
                cx="18"
                cy="18"
                r="16"
                fill="none"
                strokeWidth="3"
              />
              {/* Progress circle */}
              <circle
                className="photo-thumbnail__progress-bar"
                cx="18"
                cy="18"
                r="16"
                fill="none"
                strokeWidth="3"
                strokeDasharray={`${progress}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="photo-thumbnail__progress-text">
              {isUploading ? `${progress}%` : '...'}
            </span>
          </div>
        </div>
      )}

      {/* Completed checkmark */}
      {isCompleted && (
        <div className="photo-thumbnail__completed">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}

      {/* Error indicator */}
      {isError && (
        <div className="photo-thumbnail__error" title={uploadState?.error}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
      )}

      {/* Remove button - hide during upload */}
      {showRemove && !isUploading && onRemove && (
        <button
          type="button"
          className="photo-thumbnail__remove"
          onClick={onRemove}
          aria-label="Remove photo"
        >
          &times;
        </button>
      )}
    </div>
  )
}
