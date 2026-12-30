import Badge from './Badge'

export default function TopicCard({ topic, onSelect, isBookmarked = false, onToggleBookmark }) {
  return (
    <article className="topic-card">
      <div className="topic-card__top">
        <Badge variant="accent">{topic.category}</Badge>
        {onToggleBookmark && (
          <button
            type="button"
            className={`bookmark-btn ${isBookmarked ? 'is-active' : ''}`}
            aria-label={isBookmarked ? `Remove bookmark for ${topic.title}` : `Bookmark ${topic.title}`}
            aria-pressed={isBookmarked}
            onClick={(e) => {
              e.stopPropagation()
              onToggleBookmark(topic.id)
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 21l-7-4-7 4V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
          </button>
        )}
      </div>
      <h3 className="topic-card__title">{topic.title}</h3>
      <p className="topic-card__summary">{topic.summary}</p>
      <button type="button" className="topic-card__link" onClick={() => onSelect(topic.id)}>
        Read concise explanation →
      </button>
    </article>
  )
}
