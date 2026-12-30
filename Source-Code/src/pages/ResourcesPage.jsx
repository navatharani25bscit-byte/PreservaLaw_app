import Badge from '../components/Badge'
import Card from '../components/Card'
import { STANDARDS } from '../data/standards'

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

      <div className="section__heading" id="resources-standards">
        <h2>International standards</h2>
        <p>Widely used technical and legal standards that inform digital evidence handling.</p>
      </div>
      <div className="grid grid--2">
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
