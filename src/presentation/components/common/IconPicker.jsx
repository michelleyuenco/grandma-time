import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faInstagram,
  faYoutube,
  faTiktok,
  faXTwitter,
  faFacebook,
  faLinkedin,
  faPinterest,
  faThreads,
  faSpotify,
  faTwitch,
  faSnapchat,
  faReddit,
} from '@fortawesome/free-brands-svg-icons'
import {
  faBlog,
  faEnvelope,
  faPodcast,
  faGlobe,
  faNewspaper,
  faVideo,
  faImage,
  faMusic,
  faBookOpen,
  faRss,
  faMicrophone,
  faCamera,
} from '@fortawesome/free-solid-svg-icons'
import './IconPicker.css'

// Predefined icons for channels (social media and content platforms)
export const CHANNEL_ICONS = [
  { id: 'instagram', icon: faInstagram, label: 'Instagram', type: 'brand' },
  { id: 'youtube', icon: faYoutube, label: 'YouTube', type: 'brand' },
  { id: 'tiktok', icon: faTiktok, label: 'TikTok', type: 'brand' },
  { id: 'twitter', icon: faXTwitter, label: 'Twitter/X', type: 'brand' },
  { id: 'facebook', icon: faFacebook, label: 'Facebook', type: 'brand' },
  { id: 'linkedin', icon: faLinkedin, label: 'LinkedIn', type: 'brand' },
  { id: 'pinterest', icon: faPinterest, label: 'Pinterest', type: 'brand' },
  { id: 'threads', icon: faThreads, label: 'Threads', type: 'brand' },
  { id: 'spotify', icon: faSpotify, label: 'Spotify', type: 'brand' },
  { id: 'twitch', icon: faTwitch, label: 'Twitch', type: 'brand' },
  { id: 'snapchat', icon: faSnapchat, label: 'Snapchat', type: 'brand' },
  { id: 'reddit', icon: faReddit, label: 'Reddit', type: 'brand' },
  { id: 'blog', icon: faBlog, label: 'Blog', type: 'solid' },
  { id: 'newsletter', icon: faEnvelope, label: 'Newsletter', type: 'solid' },
  { id: 'podcast', icon: faPodcast, label: 'Podcast', type: 'solid' },
  { id: 'website', icon: faGlobe, label: 'Website', type: 'solid' },
  { id: 'newspaper', icon: faNewspaper, label: 'News', type: 'solid' },
  { id: 'video', icon: faVideo, label: 'Video', type: 'solid' },
  { id: 'image', icon: faImage, label: 'Gallery', type: 'solid' },
  { id: 'music', icon: faMusic, label: 'Music', type: 'solid' },
  { id: 'ebook', icon: faBookOpen, label: 'E-Book', type: 'solid' },
  { id: 'rss', icon: faRss, label: 'RSS Feed', type: 'solid' },
  { id: 'microphone', icon: faMicrophone, label: 'Audio', type: 'solid' },
  { id: 'camera', icon: faCamera, label: 'Photo', type: 'solid' },
]

// Helper to get icon by ID
export function getChannelIconById(iconId) {
  return CHANNEL_ICONS.find((i) => i.id === iconId) || null
}

// Component to render a channel icon by ID
export function ChannelIcon({ iconId, className = '', style = {} }) {
  const iconData = getChannelIconById(iconId)
  if (!iconData) return null
  return <FontAwesomeIcon icon={iconData.icon} className={className} style={style} />
}

export function IconPicker({ value, onChange, disabled = false }) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedIcon = CHANNEL_ICONS.find((i) => i.id === value) || null

  const handleSelect = (iconOption) => {
    onChange(iconOption.id)
    setIsOpen(false)
  }

  const handleClear = (e) => {
    e.stopPropagation()
    onChange('')
    setIsOpen(false)
  }

  return (
    <div className="icon-picker">
      <button
        type="button"
        className={`icon-picker__trigger ${isOpen ? 'icon-picker__trigger--open' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-label="Select icon"
      >
        {selectedIcon ? (
          <>
            <span className="icon-picker__selected-icon">
              <FontAwesomeIcon icon={selectedIcon.icon} />
            </span>
            <span className="icon-picker__selected-label">{selectedIcon.label}</span>
            <button
              type="button"
              className="icon-picker__clear"
              onClick={handleClear}
              aria-label="Clear icon"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3L11 11M11 3L3 11" />
              </svg>
            </button>
          </>
        ) : (
          <span className="icon-picker__placeholder">Select icon...</span>
        )}
        <svg
          className="icon-picker__chevron"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 6L8 10L12 6" />
        </svg>
      </button>

      {isOpen && (
        <div className="icon-picker__dropdown">
          <div className="icon-picker__grid">
            {CHANNEL_ICONS.map((iconOption) => (
              <button
                key={iconOption.id}
                type="button"
                className={`icon-picker__option ${value === iconOption.id ? 'icon-picker__option--selected' : ''}`}
                onClick={() => handleSelect(iconOption)}
                title={iconOption.label}
              >
                <span className="icon-picker__option-icon">
                  <FontAwesomeIcon icon={iconOption.icon} />
                </span>
                <span className="icon-picker__option-label">{iconOption.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="icon-picker__backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
