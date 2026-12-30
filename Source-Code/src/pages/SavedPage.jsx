import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Icon from '../components/Icon'
import { SEARCH_INDEX } from '../data/searchIndex'

const TYPES = ['Topic', 'Definition', 'Guide', 'Example', 'Legal reference', 'Standard']

export default function SavedPage({ bookmarks = [], onOpen, onToggleBookmark, onNavigate }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')

  const saved = useMemo(() => {
    const byId = new Map(SEARCH_INDEX.map((entry) => [entry.id, entry]))
    return bookmarks
      .map((id) => byId.get(id))
      .filter((entry) => Boolean(entry))
      .sort((a, b) => a.type.localeCompare(b.type) || a.title.localeCompare(b.title))
  }, [bookmarks])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const terms = q ? q.split(/\s+/).filter(Boolean) : []
    return saved.filter((entry) => {
      if (type !== 'All' && entry.type !== type) return false
      if (!terms.length) return true
      const haystack = `${entry.title} ${entry.type} ${entry.category} ${entry.text}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [saved, query, type])

  const groups = useMemo(() => {
    const map = new Map()
    filtered.forEach((entry) => {
      if (!map.has(entry.type)) map.set(entry.type, [])
      map.get(entry.type).push(entry)
    })
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [filtered])

  return (
    <div className="page container section" id="saved-top">
      <div className="section__heading">
        <span className="section__eyebrow">Your library</span>
        <h1>Saved content</h1>
        <p>
          Bookmarked lessons, definitions, and legal references, kept on this device so you can return
          to them anytime.
        </p>
      </div>

      {saved.length > 0 && (
        <Card>
          <div className="glossary-controls">
            <div className="glossary-controls__search">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search your saved items..."
                aria-label="Search saved items"
              />
              {query && (
                <button type="button" className="global-search__clear" aria-label="Clear saved search" onClick={() => setQuery('')}>
                  <Icon name="close" size={16} />
                </button>
              )}
            </div>
            <label className="glossary-controls__filter">
              <span>Type</span>
              <select value={type} onChange={(event) => setType(event.target.value)}>
                <option value="All">All types</option>
                {TYPES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="glossary-count">
            Showing {filtered.length} of {saved.length} saved items
            {type !== 'All' ? ` in ${type}` : ''}.
          </p>
        </Card>
      )}

      {saved.length === 0 ? (
        <Card>
          <p className="ref-muted">
            You have not bookmarked anything yet. Tap the bookmark icon on any lesson, definition, or
            legal reference to save it here.
          </p>
          <div className="detail-footer">
            <Button onClick={() => onNavigate('learn')}>Explore lessons</Button>
            <Button variant="secondary" onClick={() => onNavigate('legal-awareness')}>View legal references</Button>
          </div>
        </Card>
      ) : groups.length === 0 ? (
        <Card>
          <p className="ref-muted">No saved items match your search. Try a different word or clear the filters.</p>
        </Card>
      ) : (
        groups.map(([groupType, items]) => (
          <section key={groupType} className="saved-group">
            <div className="saved-group__head">
              <h2>{groupType}</h2>
              <Badge variant="outline">{items.length}</Badge>
            </div>
            <div className="saved-group__items">
              {items.map((entry) => (
                <article key={entry.id} className="saved-item">
                  <div className="saved-item__body">
                    <div className="saved-item__meta">
                      <Badge variant="accent">{groupType}</Badge>
                      <span>{entry.category}</span>
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.text}</p>
                  </div>
                  <div className="saved-item__actions">
                    <Button onClick={() => onOpen(entry)}>Open</Button>
                    <Button variant="secondary" onClick={() => onToggleBookmark(entry.id)}>Remove</Button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
