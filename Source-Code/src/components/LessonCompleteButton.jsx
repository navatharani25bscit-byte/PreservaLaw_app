export default function LessonCompleteButton({ lessonId, title, completedLessons = [], onToggleComplete, isDone, className = '' }) {
  if (!onToggleComplete) return null
  const done = typeof isDone === 'boolean' ? isDone : completedLessons.includes(lessonId)

  return (
    <button
      type="button"
      className={`complete-btn ${done ? 'is-done' : ''} ${className}`}
      aria-label={done ? `Mark ${title} as incomplete` : `Mark ${title} as completed`}
      aria-pressed={done}
      title={done ? 'Completed — click to undo' : 'Mark as completed'}
      onClick={(event) => {
        event.stopPropagation()
        onToggleComplete(lessonId)
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        {done && <path d="M8.5 12.5l2.5 2.5 4.5-5" />}
      </svg>
    </button>
  )
}
