import Button from '../components/Button'
import Card from '../components/Card'
import { PRESERVATION_STAGES } from '../data/guide'

export default function PreservationGuidePage({ completedChecks, onToggleCheck, onResetChecks }) {
  const total = PRESERVATION_STAGES.reduce((sum, s) => sum + s.items.length, 0)
  const pct = total ? Math.round((completedChecks.length / total) * 100) : 0

  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Step-by-step procedure</span>
        <h1>Preservation Guide</h1>
        <p>A practical checklist covering legal holds, forensic acquisition, and integrity verification.</p>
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
