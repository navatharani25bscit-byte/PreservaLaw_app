import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'
import { PRESERVATION_STAGES } from '../data/guide'

export default function DashboardPage({ topics, completedTopics, completedChecks, quizBest, onSelectTopic, onNavigate }) {
  const totalChecks = PRESERVATION_STAGES.reduce((sum, s) => sum + s.items.length, 0)
  const learnPct = topics.length ? Math.round((completedTopics.length / topics.length) * 100) : 0
  const guidePct = totalChecks ? Math.round((completedChecks.length / totalChecks) * 100) : 0

  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Your workspace</span>
        <h1>Dashboard</h1>
        <p>Track your learning progress, preservation checklist, and quiz performance in one place.</p>
      </div>

      <div className="stats-grid">
        <Card title="Topics completed" subtitle="Learn">
          <p className="stat-value">{completedTopics.length} <span className="stat-muted">/ {topics.length}</span></p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${learnPct}%` }} /></div>
        </Card>
        <Card title="Guide checklist" subtitle="Preservation Guide">
          <p className="stat-value">{completedChecks.length} <span className="stat-muted">/ {totalChecks}</span></p>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${guidePct}%` }} /></div>
        </Card>
        <Card title="Best quiz score" subtitle="Quiz">
          <p className="stat-value">{quizBest !== null ? `${quizBest}%` : '—'}</p>
          <p className="ref-muted">{quizBest !== null ? 'Saved on this device' : 'Take the quiz to set a score'}</p>
        </Card>
      </div>

      <div className="section__heading">
        <h2>Jump back in</h2>
      </div>
      <div className="grid grid--3">
        {topics.slice(0, 3).map((topic) => (
          <TopicCard key={topic.id} topic={topic} onSelect={onSelectTopic} />
        ))}
      </div>

      <div className="quick-actions">
        <div className="quick-actions__item">
          <Badge variant="accent">Practice</Badge>
          <h3>Test your key concepts</h3>
          <p>Five targeted questions on custody, hashing, holds, and imaging.</p>
          <Button onClick={() => onNavigate('quiz')}>Start Quiz</Button>
        </div>
        <div className="quick-actions__item">
          <Badge variant="accent">Procedure</Badge>
          <h3>Follow the preservation checklist</h3>
          <p>Work through step-by-step checks before acquiring evidence.</p>
          <Button variant="secondary" onClick={() => onNavigate('preservation')}>Open Guide</Button>
        </div>
      </div>
    </div>
  )
}
