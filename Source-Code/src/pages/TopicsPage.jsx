import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'

export default function TopicsPage({ topics, selectedTopicId, onSelectTopic, completedTopics = [], onToggleComplete }) {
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
        <span className="section__eyebrow">Structured lessons</span>
        <h1>Learn Digital Preservation</h1>
        <p>Select a topic for a concise explanation, practical example, and topic-specific references.</p>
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
          {filtered.map((topic) => (
            <div
              key={topic.id}
              className={`topics-layout__item ${selected?.id === topic.id ? 'is-active' : ''}`}
            >
              <TopicCard topic={topic} onSelect={onSelectTopic} />
            </div>
          ))}
        </div>

        {selected && (
          <div className="topics-layout__detail">
            <Card
              title={selected.title}
              subtitle={selected.category}
              footer={
                onToggleComplete && (
                  <Button variant={isCompleted ? 'secondary' : 'primary'} onClick={() => onToggleComplete(selected.id)}>
                    {isCompleted ? '✓ Marked as completed' : 'Mark topic as completed'}
                  </Button>
                )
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
