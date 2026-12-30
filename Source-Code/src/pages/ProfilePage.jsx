import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import { COMPLETABLE_LESSONS, LESSON_BY_ID } from '../data/searchIndex'
import { PRESERVATION_STAGES } from '../data/guide'
import { formatRelativeTime } from '../utils/time'

const PASS_SCORE = 60

function initials(name) {
  return (name || 'PL')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'PL'
}

function activityIcon(type) {
  switch (type) {
    case 'quiz': return 'Q'
    case 'bookmark': return 'B'
    case 'guide': return 'G'
    default: return '✓'
  }
}

export default function ProfilePage({
  profile,
  onSaveProfile,
  completedLessons = [],
  completedChecks = [],
  quizBest = null,
  quizHistory = [],
  bookmarks = [],
  recentlyViewed = [],
  recentActivities = [],
  onOpen,
  onToggleBookmark,
  onNavigate,
}) {
  const totalChecks = PRESERVATION_STAGES.reduce((sum, stage) => sum + stage.items.length, 0)
  const lessonPct = COMPLETABLE_LESSONS.length
    ? Math.round((completedLessons.length / COMPLETABLE_LESSONS.length) * 100)
    : 0
  const checkPct = totalChecks ? Math.round((completedChecks.length / totalChecks) * 100) : 0
  const quizCount = quizHistory.length
  const avgScore = quizCount
    ? Math.round(quizHistory.reduce((sum, attempt) => sum + attempt.score, 0) / quizCount)
    : null
  const passedCount = quizHistory.filter((attempt) => attempt.score >= PASS_SCORE).length
  const bookmarkedItems = bookmarks.map((id) => LESSON_BY_ID.get(id)).filter(Boolean)

  return (
    <div className="page container section profile-page" id="profile-top">
      <div className="section__heading">
        <span className="section__eyebrow">Local learner profile</span>
        <h1>Your Profile</h1>
        <p>Your details, learning history, bookmarks, and quiz performance in one place.</p>
      </div>

      <Card>
        <div className="profile-hero">
          <div className="profile-avatar" aria-hidden="true">{initials(profile.name)}</div>
          <div className="profile-hero__info">
            <h2>{profile.name}</h2>
            {profile.email && <p className="profile-hero__email">{profile.email}</p>}
            <div className="profile-hero__meta">
              {profile.role && <Badge variant="accent">{profile.role}</Badge>}
              {profile.organization && <Badge variant="outline">{profile.organization}</Badge>}
              <span>Member since {new Date(profile.joinedAt).toLocaleDateString()}</span>
            </div>
            {profile.goal && <p className="profile-hero__goal">{profile.goal}</p>}
          </div>
        </div>
        <ProfileForm profile={profile} onSave={onSaveProfile} />
      </Card>

      <div className="learn-divider" id="profile-history">
        <div className="section__heading">
          <h2>Learning history</h2>
          <p>Your completed lessons, preservation checklist, recently viewed items, and activity log.</p>
        </div>
        <div className="stats-grid">
          <Card title="Lessons completed" subtitle="Overall progress">
            <p className="stat-value">{lessonPct}%</p>
            <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${lessonPct}%` }} /></div>
            <p className="ref-muted">{completedLessons.length} of {COMPLETABLE_LESSONS.length} lessons</p>
          </Card>
          <Card title="Checklist" subtitle="Preservation workflow">
            <p className="stat-value">{checkPct}%</p>
            <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${checkPct}%` }} /></div>
            <p className="ref-muted">{completedChecks.length} of {totalChecks} steps checked</p>
          </Card>
          <Card title="Recently viewed" subtitle="Topics & references">
            <p className="stat-value">{recentlyViewed.length}</p>
            <p className="ref-muted">Items opened on this device</p>
          </Card>
          <Card title="Recorded actions" subtitle="Activity log">
            <p className="stat-value">{recentActivities.length}</p>
            <p className="ref-muted">Latest {recentActivities.length} learning actions</p>
          </Card>
        </div>

        <div className="profile-panels">
          <Card title="Recently viewed topics" subtitle="Continue where you left off">
            {recentlyViewed.length === 0 ? (
              <p className="ref-muted">No recently viewed topics yet.</p>
            ) : (
              <ul className="recent-view-list">
                {recentlyViewed.slice(0, 8).map((view) => {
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
            )}
          </Card>
          <Card title="Activity log" subtitle="Recent learning actions">
            {recentActivities.length === 0 ? (
              <p className="ref-muted">No activity recorded yet.</p>
            ) : (
              <ul className="activity-list">
                {recentActivities.slice(0, 8).map((activity) => (
                  <li key={activity.id} className="activity-list__item">
                    <span className="activity-list__icon" aria-hidden="true">{activityIcon(activity.type)}</span>
                    <span className="activity-list__label">{activity.label}</span>
                    <span className="activity-list__time">{formatRelativeTime(activity.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <p className="ref-muted guide-summary">
          <button type="button" className="text-link" onClick={() => onNavigate('progress')}>See full progress history →</button>
        </p>
      </div>

      <div className="learn-divider" id="profile-bookmarks">
        <div className="section__heading">
          <h2>Bookmarks</h2>
          <p>Lessons, definitions, and legal references you saved for later.</p>
        </div>
        {bookmarkedItems.length === 0 ? (
          <Card>
            <p className="ref-muted">No bookmarks yet. Tap the bookmark icon on any lesson or legal reference.</p>
            <Button variant="secondary" onClick={() => onNavigate('learn')}>Browse lessons</Button>
          </Card>
        ) : (
          <>
            <div className="saved-group__items">
              {bookmarkedItems.slice(0, 6).map((entry) => (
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
              Showing {Math.min(6, bookmarkedItems.length)} of {bookmarkedItems.length} bookmarks.
              {' '}<button type="button" className="text-link" onClick={() => onNavigate('saved')}>View all saved content →</button>
            </p>
          </>
        )}
      </div>

      <div className="learn-divider" id="profile-quiz">
        <div className="section__heading">
          <h2>Quiz performance</h2>
          <p>Your scores and consistency across quiz attempts (pass threshold {PASS_SCORE}%).</p>
        </div>
        <div className="stats-grid">
          <Card title="Best score"><p className="stat-value">{quizBest !== null ? `${quizBest}%` : '—'}</p></Card>
          <Card title="Average score"><p className="stat-value">{avgScore !== null ? `${avgScore}%` : '—'}</p></Card>
          <Card title="Attempts"><p className="stat-value">{quizCount}</p></Card>
          <Card title="Pass rate"><p className="stat-value">{quizCount ? `${Math.round((passedCount / quizCount) * 100)}%` : '—'}</p><p className="ref-muted">{passedCount} of {quizCount} passed</p></Card>
        </div>
        {quizCount === 0 ? (
          <Card>
            <p className="ref-muted">No quiz attempts yet. Take the quiz to build your performance record.</p>
            <Button onClick={() => onNavigate('quiz')}>Take the Quiz</Button>
          </Card>
        ) : (
          <Card>
            <ul className="score-list score-list--full">
              {quizHistory.slice(0, 10).map((attempt, index) => (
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
            <p className="ref-muted guide-summary">
              <button type="button" className="text-link" onClick={() => onNavigate('progress')}>See full quiz history →</button>
            </p>
          </Card>
        )}
      </div>

      <Card className="profile-note">
        <p className="ref-muted">
          Privacy: your profile and learning data stay in this browser’s localStorage. No account,
          sign-in, or server upload is required; clearing browser site data resets your record.
        </p>
      </Card>
    </div>
  )
}

function ProfileForm({ profile, onSave }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: profile.name || '',
    email: profile.email || '',
    role: profile.role || '',
    organization: profile.organization || '',
    goal: profile.goal || '',
  })

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    onSave({
      ...form,
      name: form.name.trim() || 'PreservaLaw Learner',
      email: form.email.trim(),
      role: form.role.trim(),
      organization: form.organization.trim(),
      goal: form.goal.trim(),
    })
    setEditing(false)
  }

  if (!editing) {
    return (
      <div className="profile-edit-actions">
        <Button variant="secondary" onClick={() => {
          setForm({
            name: profile.name || '',
            email: profile.email || '',
            role: profile.role || '',
            organization: profile.organization || '',
            goal: profile.goal || '',
          })
          setEditing(true)
        }}>Edit profile</Button>
      </div>
    )
  }

  return (
    <form className="profile-form" onSubmit={submit}>
      <div className="profile-form__grid">
        <label>
          <span>Display name</span>
          <input type="text" value={form.name} onChange={update('name')} placeholder="Your name" />
        </label>
        <label>
          <span>Email (optional, local only)</span>
          <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" />
        </label>
        <label>
          <span>Role</span>
          <input type="text" value={form.role} onChange={update('role')} placeholder="Student, investigator, researcher..." />
        </label>
        <label>
          <span>Organization (optional)</span>
          <input type="text" value={form.organization} onChange={update('organization')} placeholder="College, workplace..." />
        </label>
        <label className="profile-form__wide">
          <span>Learning goal</span>
          <input type="text" value={form.goal} onChange={update('goal')} placeholder="What do you want to learn?" />
        </label>
      </div>
      <div className="detail-footer">
        <Button type="submit">Save profile</Button>
        <Button type="button" variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
      </div>
    </form>
  )
}
