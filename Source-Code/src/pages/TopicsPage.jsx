import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'
import ConceptCard from '../components/ConceptCard'
import EvidenceTypeCard from '../components/EvidenceTypeCard'
import SectionHeading from '../components/SectionHeading'
import { CONCEPTS } from '../data/concepts'
import { EVIDENCE_TYPES } from '../data/evidenceTypes'

export default function TopicsPage({ topics, selectedTopicId, onSelectTopic, completedTopics = [], onToggleComplete, bookmarks = [], onToggleBookmark }) {
  const [query, setQuery] = useState('')

  const filtered = topics.filter((topic) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.category.toLowerCase().includes(q) ||
      topic.summary.toLowerCase().includes(q)
    )
  })

  const selected = topics.find((t) => t.id === selectedTopicId) || topics[0]
  const isCompleted = selected ? completedTopics.includes(selected.id) : false

  return (
    <div className="page container section" id="topics">
      <div className="section__heading">
        <span className="section__eyebrow">Learning centre</span>
        <h1>Learn Digital Preservation</h1>
        <p>Simple explanations of digital evidence preservation concepts, with topic-wise cards you can study at your own pace.</p>
      </div>

      <section className="learn-concepts">
        <SectionHeading
          eyebrow="Start with the basics"
          title="Core concepts, explained simply"
          subtitle="Plain-language foundations before you dive into the detailed topics below."
        />
        <div className="concept-grid">
          {CONCEPTS.map((concept) => (
            <ConceptCard key={concept.id} concept={concept} />
          ))}
        </div>
      </section>

      <section className="learn-divider" aria-labelledby="evidence-types-heading">
        <SectionHeading
          eyebrow="Evidence types"
          title="How to preserve common digital evidence"
          subtitle="Simple, practical guidance for the formats you encounter most often."
        />
        <div id="evidence-types-heading" className="sr-only">Common digital evidence types</div>
        <div className="evidence-type-grid">
          {EVIDENCE_TYPES.map((item) => (
            <EvidenceTypeCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <div className="learn-divider">
        <SectionHeading
          eyebrow="Topic-wise learning"
          title="Explore preservation topics"
          subtitle="Choose a card to read a concise explanation, a practical example, and trusted references."
        />
      </div>

      <div className="search-bar">
        <input
          type="search"
          className="search-input"
          placeholder="Search topics (e.g., hashing, custody, legal hold)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search topics"
        />
      </div>

      <div className="topics-layout">
        <div className="grid grid--1">
          {filtered.length === 0 && <p className="ref-muted">No topics match your search.</p>}
          {filtered.map((topic) => {
            const done = completedTopics.includes(topic.id)
            return (
              <div
                key={topic.id}
                className={`topics-layout__item ${selected?.id === topic.id ? 'is-active' : ''} ${done ? 'is-complete' : ''}`}
              >
                {done && <span className="topic-done-tag">Completed</span>}
                <TopicCard
                  topic={topic}
                  onSelect={onSelectTopic}
                  isBookmarked={bookmarks.includes(topic.id)}
                  onToggleBookmark={onToggleBookmark}
                />
              </div>
            )
          })}
        </div>

        {selected && (
          <div className="topics-layout__detail">
            <Card
              title={selected.title}
              subtitle={selected.category}
              footer={
                <div className="detail-footer">
                  {onToggleBookmark && (
                    <Button variant="secondary" onClick={() => onToggleBookmark(selected.id)}>
                      {bookmarks.includes(selected.id) ? 'Remove bookmark' : 'Bookmark topic'}
                    </Button>
                  )}
                  {onToggleComplete && (
                    <Button variant={isCompleted ? 'secondary' : 'primary'} onClick={() => onToggleComplete(selected.id)}>
                      {isCompleted ? '✓ Completed' : 'Mark topic as completed'}
                    </Button>
                  )}
                </div>
              }
            >
              <div className="detail-block">
                <h4>Concise explanation</h4>
                {selected.explanation.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="detail-block">
                <h4>Practical example</h4>
                <p className="example-box">{selected.example}</p>
              </div>
              <div className="detail-block">
                <h4>Topic-specific references</h4>
                <ul className="ref-list">
                  {selected.references.map((ref) => (
                    <li key={ref}>
                      <Badge variant="outline">{ref}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
