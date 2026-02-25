import { useState } from 'react'
import './ColorPicker.css'

// Predefined colors for categories
export const CATEGORY_COLORS = [
  { id: 'purple', color: '#8b5cf6', label: 'Purple' },
  { id: 'cyan', color: '#06b6d4', label: 'Cyan' },
  { id: 'lime', color: '#84cc16', label: 'Lime' },
  { id: 'orange', color: '#f97316', label: 'Orange' },
  { id: 'indigo', color: '#6366f1', label: 'Indigo' },
  { id: 'teal', color: '#14b8a6', label: 'Teal' },
  { id: 'pink', color: '#ec4899', label: 'Pink' },
  { id: 'blue', color: '#3b82f6', label: 'Blue' },
  { id: 'green', color: '#10b981', label: 'Green' },
  { id: 'amber', color: '#f59e0b', label: 'Amber' },
  { id: 'red', color: '#ef4444', label: 'Red' },
  { id: 'slate', color: '#64748b', label: 'Slate' },
]

export function ColorPicker({ value, onChange, disabled = false }) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedColor = CATEGORY_COLORS.find((c) => c.color === value) || null

  const handleSelect = (colorOption) => {
    onChange(colorOption.color)
    setIsOpen(false)
  }

  return (
    <div className="color-picker">
      <button
        type="button"
        className={`color-picker__trigger ${isOpen ? 'color-picker__trigger--open' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-label="Select color"
      >
        <span
          className="color-picker__swatch"
          style={{ backgroundColor: value || '#e5e7eb' }}
        />
        <span className="color-picker__label">
          {selectedColor ? selectedColor.label : 'Select color...'}
        </span>
        <svg
          className="color-picker__chevron"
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
        <div className="color-picker__dropdown">
          <div className="color-picker__grid">
            {CATEGORY_COLORS.map((colorOption) => (
              <button
                key={colorOption.id}
                type="button"
                className={`color-picker__option ${value === colorOption.color ? 'color-picker__option--selected' : ''}`}
                onClick={() => handleSelect(colorOption)}
                title={colorOption.label}
              >
                <span
                  className="color-picker__option-swatch"
                  style={{ backgroundColor: colorOption.color }}
                />
                <span className="color-picker__option-label">{colorOption.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="color-picker__backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
