import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import './ComboboxInput.css'

/**
 * Combobox input with autocomplete and create-new functionality.
 * Filters existing options as user types, and offers to create new items.
 */
export function ComboboxInput({
  value,
  options = [],
  placeholder = 'Type to search...',
  displayKey = 'name',
  valueKey = 'id',
  iconKey = null,
  colorKey = null,
  onChange,
  onCreate,
  disabled = false,
}) {
  const [inputValue, setInputValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [dropdownStyle, setDropdownStyle] = useState({})
  const inputRef = useRef(null)
  const wrapperRef = useRef(null)
  const listRef = useRef(null)
  const blurTimeoutRef = useRef(null)

  // Calculate dropdown position using fixed positioning to avoid overflow clipping
  const updateDropdownPosition = useCallback(() => {
    if (wrapperRef.current && isOpen) {
      const rect = wrapperRef.current.getBoundingClientRect()
      setDropdownStyle({
        position: 'fixed',
        top: `${rect.bottom + 4}px`,
        left: `${rect.left}px`,
        width: `${rect.width}px`,
      })
    }
  }, [isOpen])

  // Update position when dropdown opens or window resizes/scrolls
  useEffect(() => {
    if (isOpen) {
      updateDropdownPosition()
      window.addEventListener('scroll', updateDropdownPosition, true)
      window.addEventListener('resize', updateDropdownPosition)
      return () => {
        window.removeEventListener('scroll', updateDropdownPosition, true)
        window.removeEventListener('resize', updateDropdownPosition)
      }
    }
  }, [isOpen, updateDropdownPosition])

  // Cleanup blur timeout on unmount
  useEffect(() => {
    return () => {
      if (blurTimeoutRef.current) {
        clearTimeout(blurTimeoutRef.current)
      }
    }
  }, [])

  // Find the selected option to display
  const selectedOption = useMemo(() => {
    return options.find((opt) => opt[valueKey] === value) || null
  }, [options, value, valueKey])

  // Filter options based on input
  const filteredOptions = useMemo(() => {
    if (!inputValue.trim()) return options
    const search = inputValue.toLowerCase().trim()
    return options.filter((opt) =>
      opt[displayKey].toLowerCase().includes(search)
    )
  }, [options, inputValue, displayKey])

  // Check if input matches any existing option exactly
  const exactMatch = useMemo(() => {
    if (!inputValue.trim()) return null
    const search = inputValue.toLowerCase().trim()
    return options.find((opt) => opt[displayKey].toLowerCase() === search)
  }, [options, inputValue, displayKey])

  // Show "Add new" option when input doesn't match exactly
  const showCreateOption = inputValue.trim() && !exactMatch && onCreate

  // Reset input when value changes externally
  useEffect(() => {
    if (!isOpen) {
      setInputValue('')
    }
  }, [value, isOpen])

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('.combobox__option')
      if (items[highlightedIndex]) {
        items[highlightedIndex].scrollIntoView({ block: 'nearest' })
      }
    }
  }, [highlightedIndex])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
    setIsOpen(true)
    setHighlightedIndex(-1)
  }

  const handleInputFocus = () => {
    setIsOpen(true)
  }

  const handleInputBlur = () => {
    // Delay to allow click on option
    blurTimeoutRef.current = setTimeout(() => {
      setIsOpen(false)
      setInputValue('')
      setHighlightedIndex(-1)
      blurTimeoutRef.current = null
    }, 150)
  }

  const handleSelectOption = (option) => {
    // Cancel any pending blur timeout to prevent race conditions
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current)
      blurTimeoutRef.current = null
    }
    onChange(option[valueKey])
    setInputValue('')
    setIsOpen(false)
    setHighlightedIndex(-1)
  }

  const handleCreateNew = async () => {
    if (!inputValue.trim() || !onCreate) return

    // Cancel any pending blur timeout to prevent race conditions during async create
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current)
      blurTimeoutRef.current = null
    }

    try {
      const newItem = await onCreate(inputValue.trim())
      if (newItem) {
        onChange(newItem[valueKey])
      }
    } catch (error) {
      console.error('Error creating new item:', error)
    } finally {
      setInputValue('')
      setIsOpen(false)
      setHighlightedIndex(-1)
    }
  }

  const handleClear = (e) => {
    e.stopPropagation()
    // Cancel any pending blur timeout
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current)
      blurTimeoutRef.current = null
    }
    onChange(null)
    setInputValue('')
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    const totalOptions = filteredOptions.length + (showCreateOption ? 1 : 0)

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setIsOpen(true)
        setHighlightedIndex((prev) =>
          prev < totalOptions - 1 ? prev + 1 : prev
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break
      case 'Enter':
        e.preventDefault()
        if (highlightedIndex >= 0) {
          if (highlightedIndex < filteredOptions.length) {
            handleSelectOption(filteredOptions[highlightedIndex])
          } else if (showCreateOption) {
            handleCreateNew()
          }
        } else if (showCreateOption && inputValue.trim()) {
          handleCreateNew()
        }
        break
      case 'Escape':
        setIsOpen(false)
        setInputValue('')
        setHighlightedIndex(-1)
        inputRef.current?.blur()
        break
      default:
        break
    }
  }

  return (
    <div className={`combobox ${disabled ? 'combobox--disabled' : ''}`} ref={wrapperRef}>
      <div className="combobox__input-wrapper">
        {selectedOption && !isOpen ? (
          <div className="combobox__selected" onClick={() => inputRef.current?.focus()}>
            {colorKey && selectedOption[colorKey] && (
              <span
                className="combobox__color-dot"
                style={{ backgroundColor: selectedOption[colorKey] }}
              />
            )}
            {iconKey && selectedOption[iconKey] && (
              <span className="combobox__icon">{selectedOption[iconKey]}</span>
            )}
            <span className="combobox__selected-text">{selectedOption[displayKey]}</span>
            <button
              type="button"
              className="combobox__clear"
              onClick={handleClear}
              aria-label="Clear selection"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3L11 11M11 3L3 11" />
              </svg>
            </button>
          </div>
        ) : (
          <input
            ref={inputRef}
            type="text"
            className="combobox__input"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            onKeyDown={handleKeyDown}
            placeholder={selectedOption ? selectedOption[displayKey] : placeholder}
            disabled={disabled}
          />
        )}
      </div>

      {isOpen && (filteredOptions.length > 0 || showCreateOption) && (
        <ul ref={listRef} className="combobox__dropdown" style={dropdownStyle}>
          {filteredOptions.map((option, index) => (
            <li
              key={option[valueKey]}
              className={`combobox__option ${
                highlightedIndex === index ? 'combobox__option--highlighted' : ''
              } ${value === option[valueKey] ? 'combobox__option--selected' : ''}`}
              onMouseDown={() => handleSelectOption(option)}
              onMouseEnter={() => setHighlightedIndex(index)}
            >
              {colorKey && option[colorKey] && (
                <span
                  className="combobox__color-dot"
                  style={{ backgroundColor: option[colorKey] }}
                />
              )}
              {iconKey && option[iconKey] && (
                <span className="combobox__icon">{option[iconKey]}</span>
              )}
              <span className="combobox__option-text">{option[displayKey]}</span>
            </li>
          ))}
          {showCreateOption && (
            <li
              className={`combobox__option combobox__option--create ${
                highlightedIndex === filteredOptions.length ? 'combobox__option--highlighted' : ''
              }`}
              onMouseDown={handleCreateNew}
              onMouseEnter={() => setHighlightedIndex(filteredOptions.length)}
            >
              <span className="combobox__create-icon">+</span>
              <span className="combobox__create-text">
                Add "<strong>{inputValue.trim()}</strong>"
              </span>
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
