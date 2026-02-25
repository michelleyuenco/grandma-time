import { useState, useMemo } from 'react'
import { Button, ComboboxInput } from '../common'
import { PhotoUpload, PhotoThumbnail } from '../photo'
import { UPLOAD_STATUS } from '../../hooks/usePhotoUpload'
import './VisitForm.css'

export function VisitForm({
  initialData = {},
  channels = [],
  categories = [],
  currentMember,
  onSubmit,
  onCancel,
  isLoading = false,
  uploadProgress = new Map(),
}) {
  const [formData, setFormData] = useState({
    familyMemberId: initialData.familyMemberId || currentMember?.id || '',
    familyMemberName: initialData.familyMemberName || currentMember?.name || '',
    date: initialData.date || '',
    title: initialData.title || '',
    channelId: initialData.channelId || null,
    categoryId: initialData.categoryId || null,
    notes: initialData.notes || '',
    photoUrls: initialData.photoUrls || [],
  })

  const [pendingPhotos, setPendingPhotos] = useState([])
  const [showNotes, setShowNotes] = useState(!!initialData.notes)
  const [showPhotos, setShowPhotos] = useState(
    !!(initialData.photoUrls?.length > 0 || initialData.id)
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleChannelChange = (channelId) => {
    setFormData((prev) => ({ ...prev, channelId }))
  }

  const handleCategoryChange = (categoryId) => {
    setFormData((prev) => ({ ...prev, categoryId }))
  }

  const handlePhotoAdd = (files) => {
    setPendingPhotos((prev) => [...prev, ...Array.from(files)])
  }

  const handlePhotoRemove = (index) => {
    // Don't allow removal during active upload
    const progressArray = Array.from(uploadProgress.values())
    if (progressArray[index]?.status === UPLOAD_STATUS.UPLOADING) return

    setPendingPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  // Check if any uploads are in progress
  const isUploading = useMemo(() => {
    for (const state of uploadProgress.values()) {
      if (state.status === UPLOAD_STATUS.UPLOADING) return true
    }
    return false
  }, [uploadProgress])

  const handleExistingPhotoRemove = (index) => {
    setFormData((prev) => ({
      ...prev,
      photoUrls: prev.photoUrls.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData, pendingPhotos)
  }

  // Format date for display
  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <form className="visit-form" onSubmit={handleSubmit}>
      <div className="visit-form__date-row">
        <span className="visit-form__date-label">Scheduled for</span>
        <div className="visit-form__date-picker">
          <span className="visit-form__date-display">{formatDisplayDate(formData.date)}</span>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="visit-form__date-input"
            aria-label="Change date"
          />
        </div>
      </div>

      <div className="visit-form__field">
        <label htmlFor="title" className="visit-form__label">
          Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="What's this content idea about?"
          className="visit-form__input"
        />
      </div>

      <div className="visit-form__row">
        <div className="visit-form__field visit-form__field--half">
          <label className="visit-form__label">
            Channel
          </label>
          <ComboboxInput
            value={formData.channelId}
            options={channels}
            placeholder="Select a channel..."
            displayKey="name"
            valueKey="id"
            iconKey="icon"
            colorKey="color"
            onChange={handleChannelChange}
          />
        </div>

        <div className="visit-form__field visit-form__field--half">
          <label className="visit-form__label">
            Category
          </label>
          <ComboboxInput
            value={formData.categoryId}
            options={categories}
            placeholder="Select a category..."
            displayKey="name"
            valueKey="id"
            colorKey="color"
            onChange={handleCategoryChange}
          />
        </div>
      </div>

      <div className="visit-form__expandable-section">
        <div className="visit-form__field">
          <div className="visit-form__label-row">
            <label htmlFor="notes" className="visit-form__label">
              Notes
            </label>
            <button
              type="button"
              className={`visit-form__toggle-button ${showNotes ? 'visit-form__toggle-button--expanded' : ''}`}
              onClick={(e) => {
                if (showNotes) {
                  setShowNotes(false)
                  setFormData((prev) => ({ ...prev, notes: '' }))
                  e.currentTarget.blur()
                } else {
                  setShowNotes(true)
                }
              }}
              aria-label={showNotes ? "Collapse notes" : "Expand notes"}
            >
              {showNotes ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6L8 10L12 6" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M8 3V13M3 8H13" />
                </svg>
              )}
            </button>
          </div>
          <div className={`visit-form__collapsible-content ${showNotes ? 'visit-form__collapsible-content--expanded' : ''}`}>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add notes, references, or details about this content idea..."
              rows={3}
              className="visit-form__input visit-form__textarea"
            />
          </div>
        </div>
      </div>

      <div className="visit-form__expandable-section">
        <div className="visit-form__field">
          <div className="visit-form__label-row">
            <label className="visit-form__label">Photos</label>
            <button
              type="button"
              className={`visit-form__toggle-button ${showPhotos ? 'visit-form__toggle-button--expanded' : ''}`}
              onClick={(e) => {
                if (showPhotos) {
                  setShowPhotos(false)
                  setPendingPhotos([])
                  e.currentTarget.blur()
                } else {
                  setShowPhotos(true)
                }
              }}
              aria-label={showPhotos ? "Collapse photos" : "Expand photos"}
            >
              {showPhotos ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6L8 10L12 6" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M8 3V13M3 8H13" />
                </svg>
              )}
            </button>
          </div>
          <div className={`visit-form__collapsible-content ${showPhotos ? 'visit-form__collapsible-content--expanded' : ''}`}>
            {formData.photoUrls.length > 0 && (
              <div className="visit-form__existing-photos">
                {formData.photoUrls.map((url, index) => (
                  <div key={index} className="visit-form__photo-preview">
                    <img src={url} alt={`Existing photo ${index + 1}`} />
                    <button
                      type="button"
                      className="visit-form__photo-remove"
                      onClick={() => handleExistingPhotoRemove(index)}
                      aria-label="Remove photo"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            )}

            {pendingPhotos.length > 0 && (
              <div className="visit-form__pending-photos">
                {pendingPhotos.map((file, index) => {
                  // Get upload state by index (progress map is populated in same order)
                  const progressArray = Array.from(uploadProgress.values())
                  const uploadState = progressArray[index] || null

                  return (
                    <PhotoThumbnail
                      key={index}
                      src={URL.createObjectURL(file)}
                      alt={`New photo ${index + 1}`}
                      uploadState={uploadState}
                      onRemove={() => handlePhotoRemove(index)}
                      showRemove={uploadState?.status !== UPLOAD_STATUS.UPLOADING}
                    />
                  )
                })}
              </div>
            )}

            <PhotoUpload onFilesSelected={handlePhotoAdd} />
          </div>
        </div>
      </div>

      <div className="visit-form__actions">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isUploading}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading || isUploading}>
          {isUploading ? 'Uploading...' : isLoading ? 'Saving...' : initialData.id ? 'Update Idea' : 'Add Idea'}
        </Button>
      </div>
    </form>
  )
}
