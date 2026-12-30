import { useEffect, useRef, useState } from 'react'
import Badge from './Badge'
import { searchContent } from '../data/searchIndex'

export default function SearchBar({ onSelectResult }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  const results = query.trim() ? searchContent(query) : []
  const safeActiveIndex = results.length === 0 ? 0 : Math.min(activeIndex, results.length - 1)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const choose = (result) => {
    onSelectResult(result)
    setQuery('')
    setOpen(false)
  }

  const handleKeyDown = (event) => {
    if (!results.length) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActiveIndex((index) => (index + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      setActiveIndex((index) => (index - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      choose(results[safeActiveIndex] || results[0])
    }
  }

  return (
    <div className="global-search" ref={containerRef}>
      <div className="global-search__field">
        <svg
          className="global-search__icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search topics, definitions, guides, laws..."
          aria-label="Search topics, definitions, guides and legal references"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && Boolean(query.trim())}
          aria-controls="global-search-results"
        />
        {query && (
          <button
            type="button"
            className="global-search__clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery('')
              setOpen(false)
            }}
          >
            ×
          </button>
        )}
      </div>

      {open && query.trim() && (
        <div id="global-search-results" className="global-search__results" role="listbox">
          {results.length === 0 ? (
            <p className="global-search__empty">
              No matches for “{query.trim()}”. Try “hash”, “metadata”, “65B”, or “chain of custody”.
            </p>
          ) : (
            results.map((result, index) => (
              <button
                key={result.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className={`global-search__item ${index === activeIndex ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(result)}
              >
                <div className="global-search__item-head">
                  <Badge variant="accent">{result.type}</Badge>
                  <span className="global-search__category">{result.category}</span>
                </div>
                <strong className="global-search__title">{result.title}</strong>
                <span className="global-search__snippet">
                  {result.text.length > 140 ? `${result.text.slice(0, 140)}…` : result.text}
                </span>
              </button>
            ))
          )}
          {results.length > 0 && (
            <div className="global-search__footer">
              {results.length} result{results.length === 1 ? '' : 's'} · Enter to open highlighted result
            </div>
          )}
        </div>
      )}
    </div>
  )
}
