import Badge from '../components/Badge'
import Card from '../components/Card'

const STANDARDS = [
  {
    code: 'ISO/IEC 27037',
    title: 'Identification, Collection, Acquisition and Preservation of Digital Evidence',
    detail: 'International standard covering principles and procedures for handling digital evidence across jurisdictions.',
  },
  {
    code: 'NIST SP 800-86',
    title: 'Integrating Forensic Techniques into Incident Response',
    detail: 'Practical guidance on data acquisition, preservation, examination, and chain-of-custody documentation.',
  },
  {
    code: 'SWGDE',
    title: 'Best Practices for Digital Evidence Collection',
    detail: 'Consensus technical guidelines for forensic acquisition, hashing, write blocking, and documentation.',
  },
  {
    code: 'FRCP Rule 37(e)',
    title: 'Failure to Make Disclosures or to Cooperate in Discovery: ESI',
    detail: 'U.S. federal rule governing failure to preserve electronically stored information (ESI) and remedies for loss.',
  },
  {
    code: 'RFC 3227',
    title: 'Guidelines for Evidence Collection and Archiving',
    detail: 'Best-practice guidelines for collecting and archiving digital evidence with integrity and order of volatility.',
  },
]

export default function ResourcesPage({ topics }) {
  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Standards & references</span>
        <h1>Resources</h1>
        <p>Key legal and technical standards plus a concise topic-by-topic reference table.</p>
      </div>

      <div className="grid grid--2">
        {STANDARDS.map((item) => (
          <Card key={item.code} title={item.code} subtitle={item.title}>
            <p>{item.detail}</p>
          </Card>
        ))}
      </div>

      <div className="section__heading">
        <h2>Topic reference cards</h2>
      </div>
      <div className="grid grid--3">
        {topics.map((topic) => (
          <Card key={topic.id} title={topic.title} subtitle={topic.category}>
            <p>{topic.summary}</p>
            <div className="ref-tags">
              {topic.references.map((ref) => (
                <Badge key={ref} variant="outline">{ref}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
