import BookmarkButton from '../components/BookmarkButton'
import LessonCompleteButton from '../components/LessonCompleteButton'
import Button from '../components/Button'
import Card from '../components/Card'
import SectionHeading from '../components/SectionHeading'
import { PRESERVATION_STAGES } from '../data/guide'
import { PRESERVATION_PRINCIPLES } from '../data/preservationPrinciples'
import { HASH_POINTS, HASH_EXAMPLE } from '../data/integrity'

const ICONS = {
  search: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" />
    </svg>
  ),
  doc: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h6" />
    </svg>
  ),
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 3v5c0 5.25-3.5 8.5-7 10-3.5-1.5-7-4.75-7-10V5z" /><path d="M9 12l2 2 4-5" />
    </svg>
  ),
  lock: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 118 0v4" />
    </svg>
  ),
  scale: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M5 7l7-2 7 2M5 7l-2 5c0 1.7 1.3 3 3 3s3-1.3 3-3L7 7M19 7l2 5c0 1.7-1.3 3-3 3s-3-1.3-3-3l2-5M8 21h8" />
    </svg>
  ),
}

export default function PreservationGuidePage({ completedChecks, onToggleCheck, bookmarks = [], onToggleBookmark, completedLessons = [], onToggleComplete, onResetChecks }) {
  const total = PRESERVATION_STAGES.reduce((sum, s) => sum + s.items.length, 0)
  const pct = total ? Math.round((completedChecks.length / total) * 100) : 0

  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Digital evidence preservation guide</span>
        <h1>Preservation Guide</h1>
        <p>Understand the core principles—identification, documentation, integrity, secure storage, and preservation—then follow the practical checklist.</p>
      </div>

      <div id="core-principles">
        <SectionHeading
          eyebrow="Core principles"
          title="How to preserve digital evidence properly"
          subtitle="These principles protect authenticity, reliability, and admissibility from collection to courtroom."
        />
      </div>
      <div className="principle-grid">
        {PRESERVATION_PRINCIPLES.map((item) => (
          <article key={item.id} className="principle-card">
            <div className="principle-card__top">
              <div className="principle-card__icon">{ICONS[item.icon] || ICONS.doc}</div>
              <div className="card-actions">
                <LessonCompleteButton
                  lessonId={`principle-${item.id}`}
                  title={item.title}
                  completedLessons={completedLessons}
                  onToggleComplete={onToggleComplete}
                />
                <BookmarkButton
                  bookmarkId={`principle-${item.id}`}
                  title={item.title}
                  bookmarks={bookmarks}
                  onToggleBookmark={onToggleBookmark}
                />
              </div>
            </div>
            <h3 className="principle-card__title">{item.title}</h3>
            <p className="principle-card__summary">{item.summary}</p>
            <ul className="principle-card__points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="learn-divider" id="data-integrity">
        <SectionHeading
          eyebrow="Data integrity"
          title="Hash values, file integrity, and reliable originals"
          subtitle="Integrity proves digital evidence is unchanged. Reliable originals are the foundation of trustworthy proof."
        />
      </div>

      <div className="integrity-grid">
        {HASH_POINTS.map((point) => (
          <Card
            key={point.title}
            title={point.title}
            action={
              <div className="card-actions">
                <LessonCompleteButton
                  lessonId={`integrity-${point.title}`}
                  title={point.title}
                  completedLessons={completedLessons}
                  onToggleComplete={onToggleComplete}
                />
                <BookmarkButton
                  bookmarkId={`integrity-${point.title}`}
                  title={point.title}
                  bookmarks={bookmarks}
                  onToggleBookmark={onToggleBookmark}
                />
              </div>
            }
          >
            <p>{point.text}</p>
          </Card>
        ))}
      </div>

      <Card
        title="Hash comparison example"
        subtitle="How a tiny change is detected"
        action={
          <div className="card-actions">
            <LessonCompleteButton
              lessonId="integrity-example"
              title="Hash comparison example"
              completedLessons={completedLessons}
              onToggleComplete={onToggleComplete}
            />
            <BookmarkButton
              bookmarkId="integrity-example"
              title="Hash comparison example"
              bookmarks={bookmarks}
              onToggleBookmark={onToggleBookmark}
            />
          </div>
        }
      >
        <div className="hash-example">
          <div className="hash-example__row">
            <span className="hash-example__label">{HASH_EXAMPLE.original.label}</span>
            <code className="hash-example__value">{HASH_EXAMPLE.original.hash}</code>
            <span className="hash-example__status hash-example__status--neutral">Reference hash</span>
          </div>
          <div className="hash-example__row">
            <span className="hash-example__label">{HASH_EXAMPLE.unchanged.label}</span>
            <code className="hash-example__value">{HASH_EXAMPLE.unchanged.hash}</code>
            <span className="hash-example__status hash-example__status--ok">{HASH_EXAMPLE.unchanged.status}</span>
          </div>
          <div className="hash-example__row">
            <span className="hash-example__label">{HASH_EXAMPLE.changed.label}</span>
            <code className="hash-example__value">{HASH_EXAMPLE.changed.hash}</code>
            <span className="hash-example__status hash-example__status--bad">{HASH_EXAMPLE.changed.status}</span>
          </div>
        </div>
        <p className="ref-muted coc-note">Use SHA-256 (or stronger) and record hashes in the chain-of-custody log at collection, transfer, and verification.</p>
      </Card>

      <div className="learn-divider" id="preservation-checklist">
        <SectionHeading
          eyebrow="Action checklist"
          title="Step-by-step preservation workflow"
          subtitle="Use this checklist to apply the principles during real preservation work."
        />
      </div>

      <Card title={`Checklist progress: ${pct}%`} subtitle={`${completedChecks.length} of ${total} steps checked`}>
        <div className="progress-bar progress-bar--lg">
          <div className="progress-bar__fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="guide-actions">
          <Button variant="secondary" onClick={onResetChecks}>Reset checklist</Button>
        </div>
      </Card>

      <div className="guide-stages">
        {PRESERVATION_STAGES.map((stage) => (
          <Card key={stage.id} title={stage.title}>
            <ul className="checklist">
              {stage.items.map((item) => {
                const checked = completedChecks.includes(item.id)
                return (
                  <li key={item.id} className={`checklist__item ${checked ? 'is-checked' : ''}`}>
                    <label>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCheck(item.id)}
                      />
                      <span>{item.text}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
