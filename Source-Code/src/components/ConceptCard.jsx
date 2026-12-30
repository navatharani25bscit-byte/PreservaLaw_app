import BookmarkButton from './BookmarkButton'
import LessonCompleteButton from './LessonCompleteButton'

const ICONS = {
  file: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6M9 13h6M9 17h6" />
    </svg>
  ),
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 3v5c0 5.25-3.5 8.5-7 10-3.5-1.5-7-4.75-7-10V5z" />
      <path d="M9 12l2 2 4-5" />
    </svg>
  ),
  hash: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18" />
    </svg>
  ),
  link: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  ),
  lock: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 118 0v4" />
    </svg>
  ),
  scale: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M5 7l7-2 7 2M5 7l-2 5c0 1.7 1.3 3 3 3s3-1.3 3-3L7 7M19 7l2 5c0 1.7-1.3 3-3 3s-3-1.3-3-3l2-5M8 21h8" />
    </svg>
  ),
}

export default function ConceptCard({ concept, bookmarks = [], onToggleBookmark, completedLessons = [], onToggleComplete }) {
  return (
    <article className="concept-card">
      <div className="concept-card__top">
        <div className="concept-card__icon">{ICONS[concept.icon] || ICONS.file}</div>
        <div className="card-actions">
          <LessonCompleteButton
            lessonId={`definition-${concept.id}`}
            title={concept.title}
            completedLessons={completedLessons}
            onToggleComplete={onToggleComplete}
          />
          <BookmarkButton
            bookmarkId={`definition-${concept.id}`}
            title={concept.title}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
          />
        </div>
      </div>
      <h3 className="concept-card__title">{concept.title}</h3>
      <p className="concept-card__plain">{concept.plain}</p>
      <p className="concept-card__detail">{concept.detail}</p>
    </article>
  )
}
