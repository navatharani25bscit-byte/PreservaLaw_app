export default function BookmarkButton({ bookmarkId, title, bookmarks = [], onToggleBookmark, isActive, className = '' }) {
  if (!onToggleBookmark) return null
  const active = typeof isActive === 'boolean' ? isActive : bookmarks.includes(bookmarkId)

  return (
    <button
      type="button"
      className={`bookmark-btn ${active ? 'is-active' : ''} ${className}`}
      aria-label={active ? `Remove bookmark for ${title}` : `Bookmark ${title}`}
      aria-pressed={active}
      title={active ? 'Remove bookmark' : 'Bookmark for later'}
      onClick={(event) => {
        event.stopPropagation()
        onToggleBookmark(bookmarkId)
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 21l-7-4-7 4V5a2 2 0 012-2h10a2 2 0 012 2z" />
      </svg>
    </button>
  )
}
