import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import BookmarkButton from '../components/BookmarkButton'
import Icon from '../components/Icon'
import LessonCompleteButton from '../components/LessonCompleteButton'
import Card from '../components/Card'
import { GLOSSARY_TERMS } from '../data/glossary'

const SORTED = [...GLOSSARY_TERMS].sort((a, b) =>
  a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }),
)

const CATEGORIES = [...new Set(SORTED.map((item) => item.category))].sort()
const LETTERS = [...new Set(SORTED.map((item) => item.term[0].toUpperCase()))].sort()

export default function GlossaryPage({ bookmarks = [], onToggleBookmark, completedLessons = [], onToggleComplete }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const terms = q.split(/\s+/).filter(Boolean)
    return SORTED.filter((item) => {
      if (category !== 'All' && item.category !== category) return false
      if (!terms.length) return true
      const haystack = `${item.term} ${item.category} ${item.definition}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [query, category])

  const groups = useMemo(() => {
    const map = new Map()
    filtered.forEach((item) => {
      const letter = item.term[0].toUpperCase()
      if (!map.has(letter)) map.set(letter, [])
      map.get(letter).push(item)
    })
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [filtered])

  const jumpTo = (letter) => {
    document.getElementById(`glossary-letter-${letter}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page container section" id="glossary-top">
      <div className="section__heading">
        <span className="section__eyebrow">Terms & definitions</span>
        <h1>Glossary</h1>
        <p>
          Plain-language definitions of digital evidence, preservation, and legal terminology in
          alphabetical order.
        </p>
      </div>

      <Card>
        <div className="glossary-controls">
          <div className="glossary-controls__search">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search terms or definitions (e.g., hash, custody, 65B)..."
              aria-label="Search glossary terms and definitions"
            />
            {query && (
              <button type="button" className="global-search__clear" aria-label="Clear glossary search" onClick={() => setQuery('')}>
                <Icon name="close" size={16} />
              </button>
            )}
          </div>
          <label className="glossary-controls__filter">
            <span>Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="All">All categories</option>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="glossary-count">
          Showing {filtered.length} of {SORTED.length} terms
          {query.trim() ? ` for “${query.trim()}”` : ''}
          {category !== 'All' ? ` in ${category}` : ''}.
        </p>
        <div className="glossary-alphabet" aria-label="Jump to letter">
          {LETTERS.map((letter) => (
            <button key={letter} type="button" onClick={() => jumpTo(letter)} aria-label={`Jump to ${letter}`}>
              {letter}
            </button>
          ))}
        </div>
      </Card>

      {groups.length === 0 ? (
        <Card>
          <p className="ref-muted">No glossary terms match your search. Try a different word or clear the filters.</p>
        </Card>
      ) : (
        groups.map(([letter, items]) => (
          <section key={letter} id={`glossary-letter-${letter}`} className="glossary-group">
            <h2 className="glossary-group__letter">{letter}</h2>
            <div className="glossary-group__items">
              {items.map((item) => (
                <div key={item.term} className="glossary-item">
                  <div className="glossary-item__head">
                    <h3>{item.term}</h3>
                    <Badge variant="outline">{item.category}</Badge>
                    <div className="card-actions glossary-item__actions">
                      <LessonCompleteButton
                        lessonId={`glossary-${item.term}`}
                        title={item.term}
                        completedLessons={completedLessons}
                        onToggleComplete={onToggleComplete}
                      />
                      <BookmarkButton
                        bookmarkId={`glossary-${item.term}`}
                        title={item.term}
                        bookmarks={bookmarks}
                        onToggleBookmark={onToggleBookmark}
                      />
                    </div>
                  </div>
                  <p>{item.definition}</p>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
