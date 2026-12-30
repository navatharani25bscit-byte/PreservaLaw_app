import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'
import { PRESERVATION_STAGES } from '../data/guide'
import { COMPLETABLE_LESSONS, SEARCH_INDEX } from '../data/searchIndex'
import { formatRelativeTime } from '../utils/time'

function activityIcon(type) {
  switch (type) {
    case 'quiz': return 'Q'
    case 'bookmark': return 'B'
    case 'guide': return 'G'
    default: return '✓'
  }
}

export default function DashboardPage({
  topics,
  completedTopics,
  completedLessons = [],
  completedChecks,
  quizBest,
  quizHistory = [],
  bookmarks = [],
  recentlyViewed = [],
  recentActivities = [],
  onSelectTopic,
  onNavigate,
  onOpen,
  onToggleBookmark,
}) {
  const totalChecks = PRESERVATION_STAGES.reduce((sum, s) => sum + s.items.length, 0)
  const lessonPct = COMPLETABLE_LESSONS.length
    ? Math.round((completedLessons.length / COMPLETABLE_LESSONS.length) * 100)
    : 0
  const guidePct = totalChecks ? Math.round((completedChecks.length / totalChecks) * 100) : 0
  const byId = new Map(SEARCH_INDEX.map((entry) => [entry.id, entry]))
  const savedItems = bookmarks.map((id) => byId.get(id)).filter(Boolean)
  const bookmarkedTopics = topics.filter((t) => bookmarks.includes(`topic-${t.id}`))

  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Your workspace</span>
        <h1>Dashboard</h1>
        <p>Track your learning progress, completed topics, bookmarks, quiz scores, and recent activity.</p>
      </div>

      <div className="stats-grid">
        <Card title="Learning progress" subtitle="Lessons completed">
          <p className="stat-value">{lessonPct}%</p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${lessonPct}%` }} /></div>
          <p className="ref-muted">{completedLessons.length} of {COMPLETABLE_LESSONS.length} lessons completed</p>
        </Card>
        <Card title="Completed topics" subtitle="Learn">
          <p className="stat-value">{completedTopics.length} <span className="stat-muted">/ {topics.length}</span></p>
          <p className="ref-muted">{topics.length - completedTopics.length} remaining</p>
        </Card>
        <Card title="Bookmarks" subtitle="Saved lessons & references">
          <p className="stat-value">{savedItems.length}</p>
          <p className="ref-muted">Quick access to content you saved</p>
        </Card>
        <Card title="Best quiz score" subtitle="Quiz">
          <p className="stat-value">{quizBest !== null ? `${quizBest}%` : '—'}</p>
          <p className="ref-muted">{quizHistory.length ? `${quizHistory.length} attempt${quizHistory.length === 1 ? '' : 's'} recorded` : 'No attempts yet'}</p>
        </Card>
      </div>

      <div className="dashboard-panels">
        <div className="dashboard-panel">
          <div className="section__heading">
            <h2>Completed topics</h2>
            <p>Your topic completion status at a glance.</p>
          </div>
          <ul className="topic-status-list">
            {topics.map((topic) => {
              const done = completedTopics.includes(topic.id)
              return (
                <li key={topic.id} className="topic-status-list__item">
                  <span className={`status-dot ${done ? 'is-done' : ''}`} aria-hidden="true" />
                  <button type="button" className="topic-status-list__name" onClick={() => onSelectTopic(topic.id)}>
                    {topic.title}
                  </button>
                  <span className={`status-pill ${done ? 'is-done' : ''}`}>{done ? 'Completed' : 'In progress'}</span>
                </li>
              )
            })}
          </ul>
          <p className="ref-muted guide-summary">Preservation checklist: {completedChecks.length}/{totalChecks} steps ({guidePct}%)</p>
        </div>

        <div className="dashboard-panel">
          <div className="section__heading">
            <h2>Quiz scores</h2>
            <p>Recent attempts (best score saved automatically).</p>
          </div>
          {quizHistory.length === 0 ? (
            <div className="empty-state">
              <p>No quiz attempts yet.</p>
              <Button onClick={() => onNavigate('quiz')}>Take the Quiz</Button>
            </div>
          ) : (
            <ul className="score-list">
              {quizHistory.slice(0, 6).map((entry, idx) => (
                <li key={`${entry.at}-${idx}`} className="score-list__item">
                  <span className="score-list__score">{entry.score}%</span>
                  <span className="score-list__meta">{new Date(entry.at).toLocaleString()}</span>
                  {entry.score === quizBest && <Badge variant="accent">Best</Badge>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="section__heading">
        <h2>Saved content</h2>
        <p>Bookmarked lessons, definitions, and legal references. Open any item to return to it.</p>
      </div>
      {savedItems.length === 0 ? (
        <Card>
          <p className="ref-muted">No bookmarks yet. Tap the bookmark icon on any lesson, definition, or legal reference.</p>
          <div className="detail-footer">
            <Button variant="secondary" onClick={() => onNavigate('learn')}>Go to Learn</Button>
            <Button variant="secondary" onClick={() => onNavigate('saved')}>Open Saved Library</Button>
          </div>
        </Card>
      ) : (
        <>
          <div className="saved-group__items">
            {savedItems.slice(0, 6).map((entry) => (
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
                  <Button variant="secondary" onClick={() => onToggleBookmark(entry.id)}>Remove</Button>
                </div>
              </article>
            ))}
          </div>
          <p className="ref-muted guide-summary">
            Showing {Math.min(6, savedItems.length)} of {savedItems.length} saved items.
            {' '}<button type="button" className="text-link" onClick={() => onNavigate('saved')}>View all saved content →</button>
          </p>
        </>
      )}

      {bookmarkedTopics.length > 0 && (
        <div className="learn-divider">
          <div className="section__heading">
            <h2>Bookmarked topics</h2>
            <p>Your saved topic cards for quick review.</p>
          </div>
          <div className="grid grid--3">
            {bookmarkedTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                onSelect={onSelectTopic}
                isBookmarked={bookmarks.includes(`topic-${topic.id}`)}
                onToggleBookmark={onToggleBookmark}
                isCompleted={completedLessons.includes(`topic-${topic.id}`)}
              />
            ))}
          </div>
        </div>
      )}

      <div className="section__heading">
        <h2>Recently viewed</h2>
        <p>Topics and references you opened most recently, saved on this device.</p>
      </div>
      {recentlyViewed.length === 0 ? (
        <Card>
          <p className="ref-muted">No recently viewed topics yet. Open a lesson from Learn to start your history.</p>
        </Card>
      ) : (
        <Card>
          <ul className="recent-view-list">
            {recentlyViewed.slice(0, 6).map((view) => {
              const entry = byId.get(view.id)
              return (
                <li key={view.id} className="recent-view-list__item">
                  <button type="button" className="recent-view-list__name" onClick={() => entry ? onOpen(entry) : onNavigate(view.page || 'learn')}>
                    {view.title}
                  </button>
                  <Badge variant="outline">{view.type}</Badge>
                  <span className="recent-view-list__time">{formatRelativeTime(view.at)}</span>
                </li>
              )
            })}
          </ul>
          <p className="ref-muted guide-summary">
            <button type="button" className="text-link" onClick={() => onNavigate('progress')}>View full progress & history →</button>
          </p>
        </Card>
      )}

      <div className="section__heading">
        <h2>Recent activity</h2>
        <p>Your latest learning actions on this device.</p>
      </div>
      {recentActivities.length === 0 ? (
        <Card><p className="ref-muted">No recent activity yet. Complete a topic, bookmark one, or take the quiz.</p></Card>
      ) : (
        <Card>
          <ul className="activity-list">
            {recentActivities.map((activity) => (
              <li key={activity.id} className="activity-list__item">
                <span className="activity-list__icon" aria-hidden="true">{activityIcon(activity.type)}</span>
                <span className="activity-list__label">{activity.label}</span>
                <span className="activity-list__time">{formatRelativeTime(activity.at)}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}
