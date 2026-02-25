import { useState } from 'react'
import './PhotoGallery.css'

export function PhotoGallery({ photos = [], onDelete }) {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const handleClose = () => {
    setSelectedIndex(null)
  }

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1))
  }

  const handleNext = () => {
    setSelectedIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0))
  }

  if (photos.length === 0) {
    return null
  }

  return (
    <>
      <div className="photo-gallery">
        {photos.map((url, index) => (
          <button
            key={index}
            className="photo-gallery__item"
            onClick={() => setSelectedIndex(index)}
          >
            <img src={url} alt={`Photo ${index + 1}`} />
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <div className="photo-lightbox" onClick={handleClose}>
          <button
            className="photo-lightbox__close"
            onClick={handleClose}
            aria-label="Close"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <button
            className="photo-lightbox__nav photo-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation()
              handlePrev()
            }}
            aria-label="Previous photo"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <img
            src={photos[selectedIndex]}
            alt={`Photo ${selectedIndex + 1}`}
            className="photo-lightbox__image"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="photo-lightbox__nav photo-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation()
              handleNext()
            }}
            aria-label="Next photo"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="photo-lightbox__counter">
            {selectedIndex + 1} / {photos.length}
          </div>

          {onDelete && (
            <button
              className="photo-lightbox__delete"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(selectedIndex)
                if (photos.length === 1) {
                  handleClose()
                } else if (selectedIndex >= photos.length - 1) {
                  setSelectedIndex(photos.length - 2)
                }
              }}
              aria-label="Delete photo"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            </button>
          )}
        </div>
      )}
    </>
  )
}
