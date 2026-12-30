import Icon from './Icon'

export default function BookmarkButton({ bookmarkId, title, bookmarks = [], onToggleBookmark, isActive, className = '' }) {
  if (!onToggleBookmark) return null
  const active = typeof isActive === 'boolean' ? isActive : bookmarks.includes(bookmarkId)

  return (
    <button
      type="button"
      className={`icon-btn bookmark-btn ${active ? 'is-active' : ''} ${className}`}
      aria-label={active ? `Remove bookmark for ${title}` : `Bookmark ${title}`}
      aria-pressed={active}
      title={active ? 'Remove bookmark' : 'Bookmark for later'}
      onClick={(event) => {
        event.stopPropagation()
        onToggleBookmark(bookmarkId)
      }}
    >
      <Icon name="bookmark" size={18} fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
