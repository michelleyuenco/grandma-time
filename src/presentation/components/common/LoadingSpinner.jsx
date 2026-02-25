import './LoadingSpinner.css'

export function LoadingSpinner({ size = 'medium', className = '' }) {
  return (
    <div className={`spinner spinner--${size} ${className}`}>
      <div className="spinner__circle"></div>
    </div>
  )
}
