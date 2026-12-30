import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'
import { PRESERVATION_STAGES } from '../data/guide'

function formatRelativeTime(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Recently'
  const diffMs = Date.now() - date.getTime()
  const minutes = Math.floor(diffMs / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} hr ago`
  const days = Math.floor(hours / 24)
  return `${days} day${days === 1 ? '' : 's'} ago`
}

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
  completedChecks,
  quizBest,
  quizHistory = [],
  bookmarks = [],
  recentActivities = [],
  onSelectTopic,
  onNavigate,
  onToggleBookmark,
}) {
  const totalChecks = PRESERVATION_STAGES.reduce((sum, s) => sum + s.items.length, 0)
  const learnPct = topics.length ? Math.round((completedTopics.length / topics.length) * 100) : 0
  const guidePct = totalChecks ? Math.round((completedChecks.length / totalChecks) * 100) : 0
  const bookmarkedTopics = topics.filter((t) => bookmarks.includes(t.id))

  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Your workspace</span>
        <h1>Dashboard</h1>
        <p>Track your learning progress, completed topics, bookmarks, quiz scores, and recent activity.</p>
      </div>

      <div className="stats-grid">
        <Card title="Learning progress" subtitle="Topics completed">
          <p className="stat-value">{learnPct}%</p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${learnPct}%` }} /></div>
          <p className="ref-muted">{completedTopics.length} of {topics.length} topics completed</p>
        </Card>
        <Card title="Completed topics" subtitle="Learn">
          <p className="stat-value">{completedTopics.length} <span className="stat-muted">/ {topics.length}</span></p>
          <p className="ref-muted">{topics.length - completedTopics.length} remaining</p>
        </Card>
        <Card title="Bookmarks" subtitle="Saved topics">
          <p className="stat-value">{bookmarks.length}</p>
          <p className="ref-muted">Quick access to topics you saved</p>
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
        <h2>Bookmarked topics</h2>
        <p>Save topics from the Learn page for quick review.</p>
      </div>
      {bookmarkedTopics.length === 0 ? (
        <Card>
          <p className="ref-muted">No bookmarks yet. Open Learn and tap the bookmark icon on a topic.</p>
          <Button variant="secondary" onClick={() => onNavigate('learn')}>Go to Learn</Button>
        </Card>
      ) : (
        <div className="grid grid--3">
          {bookmarkedTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              onSelect={onSelectTopic}
              isBookmarked={bookmarks.includes(topic.id)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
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
