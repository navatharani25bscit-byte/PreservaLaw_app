import Icon from './Icon'

export default function LessonCompleteButton({ lessonId, title, completedLessons = [], onToggleComplete, isDone, className = '' }) {
  if (!onToggleComplete) return null
  const done = typeof isDone === 'boolean' ? isDone : completedLessons.includes(lessonId)

  return (
    <button
      type="button"
      className={`icon-btn complete-btn ${done ? 'is-done' : ''} ${className}`}
      aria-label={done ? `Mark ${title} as incomplete` : `Mark ${title} as completed`}
      aria-pressed={done}
      title={done ? 'Completed — click to undo' : 'Mark as completed'}
      onClick={(event) => {
        event.stopPropagation()
        onToggleComplete(lessonId)
      }}
    >
      <Icon name="check-circle" size={18} fill="none" />
    </button>
  )
}
