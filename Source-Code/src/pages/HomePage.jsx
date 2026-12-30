import Button from '../components/Button'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'

export default function HomePage({ topics, onSelectTopic, onNavigate }) {
  return (
    <div className="page">
      <section className="hero">
        <div className="container hero__inner">
          <span className="eyebrow">Digital Evidence Preservation Guide</span>
          <h1 className="hero__title">Legal concepts, made clear and practical.</h1>
          <p className="hero__lead">
            PreservaLaw breaks down complex digital preservation law into concise explanations,
            real-world examples, and topic-specific references you can trust.
          </p>
          <div className="hero__actions">
            <Button onClick={() => onNavigate('topics')}>Explore Topics</Button>
            <Button variant="secondary" onClick={() => onNavigate('reference')}>Quick Reference</Button>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section__heading">
          <h2>Start with the essentials</h2>
          <p>Short explanations focused on the core principles of preserving digital evidence.</p>
        </div>
        <div className="grid grid--3">
          {topics.slice(0, 3).map((topic) => (
            <TopicCard key={topic.id} topic={topic} onSelect={onSelectTopic} />
          ))}
        </div>
      </section>

      <section className="section container">
        <Card title="Why preservation matters" subtitle="What you will be able to do">
          <ul className="check-list">
            <li>Understand chain of custody, hashing, and forensic imaging in plain language.</li>
            <li>Apply practical examples to everyday evidence handling scenarios.</li>
            <li>Look up legal standards and guidelines quickly when needed.</li>
          </ul>
        </Card>
      </section>
    </div>
  )
}
