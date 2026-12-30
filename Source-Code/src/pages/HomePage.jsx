import Button from '../components/Button'
import TopicCard from '../components/TopicCard'
import SectionHeading from '../components/SectionHeading'
import HeroEvidenceArt, { FeatureIcon } from '../components/EvidenceArt'

const PILLARS = [
  {
    icon: 'compass',
    title: 'Understand Concepts',
    text: 'Complex digital-preservation law translated into short, plain-language explanations.',
    cta: 'Browse topics',
    target: 'topics',
  },
  {
    icon: 'layers',
    title: 'See Real Examples',
    text: 'Concrete scenarios — from hashing images to sealing custody logs — make rules stick.',
    cta: 'View examples',
    target: 'topics',
  },
  {
    icon: 'checklist',
    title: 'Test Key Concepts',
    text: 'Revisit essential principles step by step so you know exactly what to verify.',
    cta: 'Explore concepts',
    target: 'topics',
  },
  {
    icon: 'bookmark',
    title: 'Access Quick Reference',
    text: 'Standards and guidelines — NIST, ISO/IEC, SWGDE — gathered in one clean lookup.',
    cta: 'Open reference',
    target: 'reference',
  },
]

const WORKFLOW = [
  { number: '01', title: 'Identify', text: 'Locate relevant digital sources and anticipate preservation duties.' },
  { number: '02', title: 'Preserve', text: 'Suspend routine deletion and issue clear legal holds to custodians.' },
  { number: '03', title: 'Acquire', text: 'Capture forensic images with write blockers and preserve metadata.' },
  { number: '04', title: 'Verify', text: 'Confirm SHA-256 hashes and document every link in the chain of custody.' },
]

export default function HomePage({ topics, onSelectTopic, onNavigate }) {
  return (
    <div className="page home-page">
      <section className="hero hero--split">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">PreservaLaw • Digital Evidence Preservation Guide</span>
            <h1 className="hero__title">Every Digital Detail Matters</h1>
            <p className="hero__lead">
              Master the legal principles of digital preservation without the legal jargon.
              Clear explanations, practical examples, and trusted standards — organized so you
              can protect evidence with confidence.
            </p>
            <div className="hero__actions">
              <Button className="btn--hero" onClick={() => onNavigate('topics')}>
                Get Started <span aria-hidden="true">→</span>
              </Button>
              <Button variant="secondary" onClick={() => onNavigate('reference')}>
                Quick Reference
              </Button>
            </div>
            <div className="hero__highlights">
              <div className="hero-highlight">
                <strong>{topics.length}</strong>
                <span>Core Topics</span>
              </div>
              <div className="hero-highlight">
                <strong>100%</strong>
                <span>Plain Language</span>
              </div>
              <div className="hero-highlight">
                <strong>NIST · ISO</strong>
                <span>Key Standards</span>
              </div>
            </div>
          </div>
          <div className="hero__visual">
            <HeroEvidenceArt />
          </div>
        </div>
      </section>

      <section className="section container" id="features">
        <SectionHeading
          eyebrow="Designed for clarity"
          title="Everything you need to preserve with confidence"
          subtitle="A focused learning and reference experience for students, investigators, and legal professionals."
          align="center"
        />
        <div className="pillar-grid">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="pillar-card">
              <div className="pillar-card__icon">
                <FeatureIcon name={pillar.icon} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
              <button type="button" className="pillar-card__link" onClick={() => onNavigate(pillar.target)}>
                {pillar.cta} →
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="workflow-band" id="workflow">
        <div className="container">
          <SectionHeading
            eyebrow="The preservation lifecycle"
            title="Four stages where details decide admissibility"
            subtitle="Understand how each step protects the integrity and credibility of digital evidence."
            align="center"
          />
          <div className="workflow-steps">
            {WORKFLOW.map((step) => (
              <div key={step.number} className="workflow-step">
                <span className="workflow-step__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="topics">
        <SectionHeading
          eyebrow="Start with the essentials"
          title="Core topics, concisely explained"
          subtitle="Jump straight into the principles that courts and investigators rely on most."
        />
        <div className="grid grid--3">
          {topics.slice(0, 3).map((topic) => (
            <TopicCard key={topic.id} topic={topic} onSelect={onSelectTopic} />
          ))}
        </div>
      </section>

      <section className="section container" id="get-started">
        <div className="cta-panel">
          <div className="cta-panel__text">
            <span className="eyebrow">Built for precision</span>
            <h2>Ready to master digital evidence preservation?</h2>
            <p>Begin with the foundations and build a practical reference library as you go.</p>
          </div>
          <Button className="btn--hero" onClick={() => onNavigate('topics')}>
            Get Started <span aria-hidden="true">→</span>
          </Button>
        </div>
      </section>
    </div>
  )
}
