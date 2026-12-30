import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'
import ConceptCard from '../components/ConceptCard'
import EvidenceTypeCard from '../components/EvidenceTypeCard'
import BookmarkButton from '../components/BookmarkButton'
import LessonCompleteButton from '../components/LessonCompleteButton'
import SectionHeading from '../components/SectionHeading'
import { CONCEPTS } from '../data/concepts'
import { EVIDENCE_TYPES } from '../data/evidenceTypes'
import { CASE_EXAMPLES } from '../data/caseExamples'

export default function TopicsPage({ topics, selectedTopicId, onSelectTopic, completedTopics = [], onToggleComplete, bookmarks = [], onToggleBookmark, completedLessons = [], onToggleCompleteLesson }) {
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

      <section className="learn-concepts" id="core-concepts">
        <SectionHeading
          eyebrow="Start with the basics"
          title="Core concepts, explained simply"
          subtitle="Plain-language foundations before you dive into the detailed topics below."
        />
        <div className="concept-grid">
          {CONCEPTS.map((concept) => (
            <ConceptCard
              key={concept.id}
              concept={concept}
              bookmarks={bookmarks}
              onToggleBookmark={onToggleBookmark}
              completedLessons={completedLessons}
              onToggleComplete={onToggleCompleteLesson}
            />
          ))}
        </div>
      </section>

      <section className="learn-divider" id="evidence-types" aria-labelledby="evidence-types-heading">
        <SectionHeading
          eyebrow="Evidence types"
          title="How to preserve common digital evidence"
          subtitle="Simple, practical guidance for the formats you encounter most often."
        />
        <div id="evidence-types-heading" className="sr-only">Common digital evidence types</div>
        <div className="evidence-type-grid">
          {EVIDENCE_TYPES.map((item) => (
            <EvidenceTypeCard
              key={item.id}
              item={item}
              bookmarks={bookmarks}
              onToggleBookmark={onToggleBookmark}
              completedLessons={completedLessons}
              onToggleComplete={onToggleCompleteLesson}
            />
          ))}
        </div>
      </section>

      <section className="learn-divider" id="case-examples" aria-labelledby="case-examples-heading">
        <SectionHeading
          eyebrow="Real-world-inspired examples"
          title="How preservation concepts apply in practice"
          subtitle="Fictional scenarios based on common situations—showing what to do and why it matters."
        />
        <div id="case-examples-heading" className="sr-only">Fictional case examples</div>
        <div className="case-example-grid">
          {CASE_EXAMPLES.map((item) => (
            <article key={item.id} className="case-example-card">
              <div className="case-example-card__top">
                <h3 className="case-example-card__title">{item.title}</h3>
                <div className="card-actions">
                  <LessonCompleteButton
                    lessonId={`example-${item.id}`}
                    title={item.title}
                    completedLessons={completedLessons}
                    onToggleComplete={onToggleCompleteLesson}
                  />
                  <BookmarkButton
                    bookmarkId={`example-${item.id}`}
                    title={item.title}
                    bookmarks={bookmarks}
                    onToggleBookmark={onToggleBookmark}
                  />
                </div>
              </div>
              <p className="case-example-card__label">Situation</p>
              <p className="case-example-card__text">{item.situation}</p>
              <p className="case-example-card__label">Concepts applied</p>
              <div className="case-example-card__tags">
                {item.applies.map((tag) => (
                  <Badge key={tag} variant="accent">{tag}</Badge>
                ))}
              </div>
              <p className="case-example-card__label">What good preservation looks like</p>
              <ul className="case-example-card__list">
                {item.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
              <p className="case-example-card__lesson"><strong>Lesson:</strong> {item.lesson}</p>
            </article>
          ))}
        </div>
        <p className="ref-muted coc-note">These are fictional educational examples, not legal advice or real cases.</p>
      </section>

      <div className="learn-divider" id="topic-explorer">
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
                  isBookmarked={bookmarks.includes(`topic-${topic.id}`)}
                  onToggleBookmark={onToggleBookmark}
                  isCompleted={completedLessons.includes(`topic-${topic.id}`)}
                  onToggleComplete={onToggleCompleteLesson}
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
                  {onToggleCompleteLesson && (
                    <Button variant={completedLessons.includes(`topic-${selected.id}`) ? 'secondary' : 'primary'} onClick={() => onToggleCompleteLesson(`topic-${selected.id}`)}>
                      {completedLessons.includes(`topic-${selected.id}`) ? '✓ Lesson completed' : 'Mark lesson as completed'}
                    </Button>
                  )}
                  {onToggleBookmark && (
                    <Button variant="secondary" onClick={() => onToggleBookmark(`topic-${selected.id}`)}>
                      {bookmarks.includes(`topic-${selected.id}`) ? 'Remove bookmark' : 'Bookmark topic'}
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
