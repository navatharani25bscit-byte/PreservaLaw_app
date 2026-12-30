import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Icon from '../components/Icon'
import { QUICK_REFERENCE_ITEMS, QUICK_REFERENCE_KINDS } from '../data/quickReference'

export default function QuickReferencePage({ onOpen }) {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('All')
  const [copied, setCopied] = useState(false)

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return QUICK_REFERENCE_ITEMS.filter((item) => {
      if (kind !== 'All' && item.kind !== kind) return false
      if (!terms.length) return true
      const haystack = `${item.title} ${item.kind} ${item.category} ${item.text} ${(item.details || []).join(' ')}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [query, kind])

  const groups = useMemo(() => {
    const map = new Map()
    filtered.forEach((item) => {
      if (!map.has(item.kind)) map.set(item.kind, [])
      map.get(item.kind).push(item)
    })
    return QUICK_REFERENCE_KINDS.filter((label) => map.has(label)).map((label) => [label, map.get(label)])
  }, [filtered])

  const copySummary = async () => {
    const text = QUICK_REFERENCE_KINDS.map((label) => {
      const items = QUICK_REFERENCE_ITEMS.filter((item) => item.kind === label)
      const lines = items.map((item) => {
        const extra = item.details ? `\n${item.details.map((point) => `  - ${point}`).join('\n')}` : ''
        return `${item.title} (${item.category}): ${item.text}${extra}`
      })
      return `${label.toUpperCase()}\n${lines.join('\n')}`
    }).join('\n\n')

    try {
      await navigator.clipboard.writeText(`PreservaLaw — Quick Reference\n\n${text}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page container section quick-reference" id="quick-reference-top">
      <div className="section__heading">
        <span className="section__eyebrow">One-page study sheet</span>
        <h1>Quick Reference</h1>
        <p>
          Important definitions, preservation principles, and concise topic summaries together for
          fast review—searchable, printable, and copyable.
        </p>
      </div>

      <Card className="quick-ref__no-print">
        <div className="glossary-controls">
          <div className="glossary-controls__search">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search definitions, principles, and summaries..."
              aria-label="Search quick reference"
            />
            {query && (
              <button type="button" className="global-search__clear" aria-label="Clear quick reference search" onClick={() => setQuery('')}>
                <Icon name="close" size={16} />
              </button>
            )}
          </div>
          <label className="glossary-controls__filter">
            <span>Section</span>
            <select value={kind} onChange={(event) => setKind(event.target.value)}>
              <option value="All">All sections</option>
              {QUICK_REFERENCE_KINDS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="quick-ref__actions">
          <p className="glossary-count">
            Showing {filtered.length} of {QUICK_REFERENCE_ITEMS.length} entries.
          </p>
          <div className="quick-ref__buttons">
            <Button variant="secondary" onClick={copySummary}>
              <Icon name={copied ? 'check' : 'copy'} size={16} style={{ marginRight: '0.45rem', verticalAlign: '-2px' }} />
              {copied ? 'Copied' : 'Copy full reference'}
            </Button>
            <Button variant="secondary" onClick={() => window.print()}>
              <Icon name="print" size={16} style={{ marginRight: '0.45rem', verticalAlign: '-2px' }} />
              Print / Save PDF
            </Button>
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <p className="ref-muted">No quick reference entries match your search. Try another word or clear the filters.</p>
        </Card>
      ) : (
        groups.map(([label, items]) => (
          <section key={label} className="quick-ref__group" id={`quick-ref-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="section__heading">
              <h2>{label}</h2>
              <p>{items.length} entries</p>
            </div>
            <div className="quick-ref__list">
              {items.map((item) => (
                <article key={item.id} className="quick-ref__item">
                  <div className="quick-ref__item-head">
                    <h3>{item.title}</h3>
                    <Badge variant="outline">{item.category}</Badge>
                  </div>
                  <p>{item.text}</p>
                  {item.details && (
                    <ul className="quick-ref__points">
                      {item.details.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  )}
                  {item.link && (
                    <button type="button" className="text-link quick-ref__no-print" onClick={() => onOpen(item.link)}>
                      Open full lesson →
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
