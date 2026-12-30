import Badge from './Badge'

import BookmarkButton from './BookmarkButton'

export default function TopicCard({ topic, onSelect, isBookmarked = false, onToggleBookmark }) {
  return (
    <article className="topic-card">
      <div className="topic-card__top">
        <Badge variant="accent">{topic.category}</Badge>
        <BookmarkButton
          bookmarkId={`topic-${topic.id}`}
          title={topic.title}
          isActive={isBookmarked}
          onToggleBookmark={onToggleBookmark}
        />
      </div>
      <h3 className="topic-card__title">{topic.title}</h3>
      <p className="topic-card__summary">{topic.summary}</p>
      <button type="button" className="topic-card__link" onClick={() => onSelect(topic.id)}>
        Read concise explanation →
      </button>
    </article>
  )
}
