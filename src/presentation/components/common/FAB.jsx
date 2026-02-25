import './FAB.css'

export function FAB({ onClick, label = 'Add', icon }) {
  return (
    <button className="fab" onClick={onClick} aria-label={label}>
      {icon || (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      )}
    </button>
  )
}
