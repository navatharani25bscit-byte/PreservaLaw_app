import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Icon from '../components/Icon'
import { COMPLETABLE_LESSONS, LESSON_BY_ID } from '../data/searchIndex'
import { PRESERVATION_STAGES } from '../data/guide'
import { formatRelativeTime } from '../utils/time'

const PASS_SCORE = 60
const TYPES = ['Topic', 'Definition', 'Guide', 'Example', 'Legal reference']

export default function ProgressPage({
  topics = [],
  completedLessons = [],
  completedChecks = [],
  quizBest = null,
  quizHistory = [],
  recentlyViewed = [],
  onOpen,
  onToggleComplete,
  onNavigate,
  onClearRecentlyViewed,
}) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')

  const totalChecks = PRESERVATION_STAGES.reduce((sum, stage) => sum + stage.items.length, 0)
  const lessonPct = COMPLETABLE_LESSONS.length
    ? Math.round((completedLessons.length / COMPLETABLE_LESSONS.length) * 100)
    : 0
  const topicPct = topics.length
    ? Math.round((topics.filter((topic) => completedLessons.includes(`topic-${topic.id}`)).length / topics.length) * 100)
    : 0
  const checkPct = totalChecks ? Math.round((completedChecks.length / totalChecks) * 100) : 0

  const completedEntries = useMemo(
    () => completedLessons.map((id) => LESSON_BY_ID.get(id)).filter(Boolean),
    [completedLessons],
  )

  const filteredCompleted = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return completedEntries.filter((entry) => {
      if (type !== 'All' && entry.type !== type) return false
      if (!terms.length) return true
      const haystack = `${entry.title} ${entry.type} ${entry.category} ${entry.text}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [completedEntries, query, type])

  const upNext = useMemo(
    () => COMPLETABLE_LESSONS.filter((entry) => !completedLessons.includes(entry.id)).slice(0, 4),
    [completedLessons],
  )

  const byType = useMemo(() => {
    const map = new Map()
    COMPLETABLE_LESSONS.forEach((entry) => {
      if (!map.has(entry.type)) map.set(entry.type, { total: 0, done: 0 })
      const stats = map.get(entry.type)
      stats.total += 1
      if (completedLessons.includes(entry.id)) stats.done += 1
    })
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [completedLessons])

  const quizCount = quizHistory.length
  const avgScore = quizCount
    ? Math.round(quizHistory.reduce((sum, attempt) => sum + attempt.score, 0) / quizCount)
    : null
  const passedCount = quizHistory.filter((attempt) => attempt.score >= PASS_SCORE).length
  const passRate = quizCount ? Math.round((passedCount / quizCount) * 100) : 0

  return (
    <div className="page container section" id="progress-top">
      <div className="section__heading">
        <span className="section__eyebrow">Your learning record</span>
        <h1>Progress</h1>
        <p>
          Completed lessons, quiz history, and recently viewed topics—tracked locally on this device
          with localStorage.
        </p>
      </div>

      <div className="stats-grid">
        <Card title="Lessons completed" subtitle="All learning content">
          <p className="stat-value">{lessonPct}%</p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${lessonPct}%` }} /></div>
          <p className="ref-muted">{completedLessons.length} of {COMPLETABLE_LESSONS.length} lessons completed</p>
        </Card>
        <Card title="Topics completed" subtitle="Learning centre">
          <p className="stat-value">{topicPct}%</p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${topicPct}%` }} /></div>
          <p className="ref-muted">{topics.length - topics.filter((topic) => completedLessons.includes(`topic-${topic.id}`)).length} topics remaining</p>
        </Card>
        <Card title="Best quiz score" subtitle="Quiz">
          <p className="stat-value">{quizBest !== null ? `${quizBest}%` : '—'}</p>
          <p className="ref-muted">{quizCount ? `${quizCount} attempt${quizCount === 1 ? '' : 's'} recorded` : 'No attempts yet'}</p>
        </Card>
        <Card title="Checklist" subtitle="Preservation guide">
          <p className="stat-value">{checkPct}%</p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${checkPct}%` }} /></div>
          <p className="ref-muted">{completedChecks.length} of {totalChecks} steps checked</p>
        </Card>
      </div>

      <div className="progress-breakdown">
        <div className="section__heading">
          <h2>Progress by content type</h2>
          <p>See where you have completed lessons and where to focus next.</p>
        </div>
        <div className="progress-breakdown__grid">
          {byType.map(([entryType, stats]) => {
            const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0
            return (
              <div key={entryType} className="progress-breakdown__item">
                <div className="progress-breakdown__head">
                  <strong>{entryType}</strong>
                  <span>{stats.done} / {stats.total}</span>
                </div>
                <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${pct}%` }} /></div>
              </div>
            )
          })}
        </div>
      </div>

      {upNext.length > 0 && (
        <div className="learn-divider">
          <div className="section__heading">
            <h2>Continue learning</h2>
            <p>Suggested lessons from your progress record.</p>
          </div>
          <div className="saved-group__items">
            {upNext.map((entry) => (
              <article key={entry.id} className="saved-item">
                <div className="saved-item__body">
                  <div className="saved-item__meta">
                    <Badge variant="accent">{entry.type}</Badge>
                    <span>{entry.category}</span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                </div>
                <div className="saved-item__actions">
                  <Button onClick={() => onOpen(entry)}>Open</Button>
                  <Button variant="secondary" onClick={() => onToggleComplete(entry.id)}>Mark complete</Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="learn-divider" id="completed-lessons">
        <div className="section__heading">
          <h2>Completed lessons</h2>
          <p>Lessons, definitions, examples, and legal references you have marked complete.</p>
        </div>
        {completedEntries.length > 0 && (
          <Card>
            <div className="glossary-controls">
              <div className="glossary-controls__search">
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search completed lessons..."
                  aria-label="Search completed lessons"
                />
                {query && (
                  <button type="button" className="global-search__clear" aria-label="Clear completed lessons search" onClick={() => setQuery('')}>
                    <Icon name="close" size={16} />
                  </button>
                )}
              </div>
              <label className="glossary-controls__filter">
                <span>Type</span>
                <select value={type} onChange={(event) => setType(event.target.value)}>
                  <option value="All">All types</option>
                  {TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
            </div>
            <p className="glossary-count">
              Showing {filteredCompleted.length} of {completedEntries.length} completed lessons.
            </p>
          </Card>
        )}
        {completedEntries.length === 0 ? (
          <Card>
            <p className="ref-muted">No completed lessons yet. Tap the check icon on any lesson to track it here.</p>
            <Button onClick={() => onNavigate('learn')}>Browse lessons</Button>
          </Card>
        ) : filteredCompleted.length === 0 ? (
          <Card><p className="ref-muted">No completed lessons match your search.</p></Card>
        ) : (
          <div className="saved-group__items">
            {filteredCompleted.map((entry) => (
              <article key={entry.id} className="saved-item">
                <div className="saved-item__body">
                  <div className="saved-item__meta">
                    <Badge variant="accent">{entry.type}</Badge>
                    <span>{entry.category}</span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                </div>
                <div className="saved-item__actions">
                  <Button onClick={() => onOpen(entry)}>Open</Button>
                  <Button variant="secondary" onClick={() => onToggleComplete(entry.id)}>Mark incomplete</Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="learn-divider" id="quiz-history">
        <div className="section__heading">
          <h2>Quiz history</h2>
          <p>Every quiz attempt saved on this device, with a pass threshold of {PASS_SCORE}%.</p>
        </div>
        <div className="quiz-history-stats">
          <Card title="Attempts"><p className="stat-value">{quizCount}</p></Card>
          <Card title="Average score"><p className="stat-value">{avgScore !== null ? `${avgScore}%` : '—'}</p></Card>
          <Card title="Pass rate"><p className="stat-value">{quizCount ? `${passRate}%` : '—'}</p><p className="ref-muted">{passedCount} of {quizCount} passed</p></Card>
          <Card title="Latest score"><p className="stat-value">{quizHistory[0] ? `${quizHistory[0].score}%` : '—'}</p></Card>
        </div>
        {quizCount === 0 ? (
          <Card>
            <p className="ref-muted">No quiz attempts yet. Take the interactive quiz to start your history.</p>
            <Button onClick={() => onNavigate('quiz')}>Take the Quiz</Button>
          </Card>
        ) : (
          <Card>
            <ul className="score-list score-list--full">
              {quizHistory.map((attempt, index) => (
                <li key={`${attempt.at}-${index}`} className="score-list__item">
                  <span className="score-list__score">{attempt.score}%</span>
                  <span className="score-list__meta">{new Date(attempt.at).toLocaleString()}</span>
                  <Badge variant={attempt.score >= PASS_SCORE ? 'accent' : 'outline'}>
                    {attempt.score >= PASS_SCORE ? 'Passed' : 'Review'}
                  </Badge>
                  {attempt.score === quizBest && <Badge>Best</Badge>}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      <div className="learn-divider" id="recently-viewed">
        <div className="section__heading">
          <h2>Recently viewed topics & references</h2>
          <p>The last lessons and legal references you opened, in order.</p>
        </div>
        {recentlyViewed.length === 0 ? (
          <Card>
            <p className="ref-muted">Nothing viewed yet. Opening a topic or search result adds it to this list.</p>
            <Button variant="secondary" onClick={() => onNavigate('learn')}>Go to Learn</Button>
          </Card>
        ) : (
          <Card
            title={`${recentlyViewed.length} recent item${recentlyViewed.length === 1 ? '' : 's'}`}
            action={<Button variant="secondary" onClick={onClearRecentlyViewed}>Clear history</Button>}
          >
            <ul className="recent-view-list">
              {recentlyViewed.map((view) => {
                const entry = LESSON_BY_ID.get(view.id)
                return (
                  <li key={view.id} className="recent-view-list__item">
                    <button type="button" className="recent-view-list__name" onClick={() => entry ? onOpen(entry) : onNavigate(view.page || 'learn')}>
                      {view.title}
                    </button>
                    <Badge variant="outline">{view.type || 'Page'}</Badge>
                    <span className="recent-view-list__time">{formatRelativeTime(view.at)}</span>
                  </li>
                )
              })}
            </ul>
          </Card>
        )}
      </div>
    </div>
  )
}
