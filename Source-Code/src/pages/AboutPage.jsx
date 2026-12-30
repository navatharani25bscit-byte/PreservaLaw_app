import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import SectionHeading from '../components/SectionHeading'
import { COMPLETABLE_LESSONS } from '../data/searchIndex'
import { VERIFIED_ON } from '../data/legalAwareness'

const PROBLEM_POINTS = [
  'Legal and forensic rules for electronic records are often written in dense statutory and technical language.',
  'Relevant guidance is scattered across statutes, court decisions, and international standards, making it hard to see the full picture.',
  'Digital data is volatile—logs rotate, devices are reused, and files are overwritten—so delays can permanently weaken a case.',
  'Missing hashes, incomplete custody logs, or lost metadata can turn otherwise useful material into evidence that is difficult to authenticate.',
]

const OBJECTIVES = [
  'Translate digital evidence preservation concepts into clear, plain-language explanations.',
  'Build a step-by-step understanding of identification, documentation, integrity, secure storage, and preservation.',
  'Connect practical habits to verified legal requirements and recognized forensic standards.',
  'Provide fast-lookup definitions, summaries, and checklists for use during study or review.',
  'Let learners test understanding, save key references, and track their own progress—privately on their device.',
]

const FEATURES = [
  { title: 'Learning centre', text: 'Core concepts, evidence-type guidance, topic-wise lessons, and fictional real-world-inspired examples.', page: 'learn' },
  { title: 'Preservation guide', text: 'Five core principles, hash integrity demonstrations, and an interactive step-by-step checklist.', page: 'preservation' },
  { title: 'Chain of custody & metadata', text: 'Documentation fields, sample custody records, transfer logs, and file-property education.', page: 'chain-of-custody' },
  { title: 'Legal awareness (India)', text: 'Verified BSA, BNSS, BNS, IT Act, DPDP Act, CERT-In Directions, and Supreme Court decisions.', page: 'legal-awareness' },
  { title: 'Alphabetical glossary', text: 'Simple definitions of digital evidence, forensic, and legal terminology with search and A–Z navigation.', page: 'glossary' },
  { title: 'Global search', text: 'Find topics, definitions, guides, examples, legal references, and standards from one search box.', page: 'learn' },
  { title: 'Interactive quiz', text: 'Multiple-choice questions with explanations, percentage scores, and answer review.', page: 'quiz' },
  { title: 'Quick reference', text: 'A searchable, printable one-page sheet of key definitions, principles, and concise summaries.', page: 'quick-reference' },
  { title: 'Bookmarks & progress', text: 'Save lessons and legal references, mark lessons complete, review quiz history, and open a local profile.', page: 'profile' },
]

const INTENDED_USERS = [
  {
    audience: 'Law students & educators',
    text: 'A structured, approachable introduction to digital evidence law and preservation practice for classroom study and self-learning.',
  },
  {
    audience: 'Advocates & legal practitioners',
    text: 'A clear summary of evidentiary requirements—such as BSA Sections 57 and 63(4) and leading Supreme Court rulings—to support case preparation.',
  },
  {
    audience: 'Investigators & forensic practitioners',
    text: 'Reinforcement of sound acquisition, hashing, metadata handling, and chain-of-custody habits aligned with ISO/IEC 27037, NIST SP 800-86, and SWGDE.',
  },
  {
    audience: 'IT, compliance & incident-response teams',
    text: 'Practical guidance on legal holds, log retention, CERT-In duties, and preserving context before routine deletion or overwriting.',
  },
  {
    audience: 'Organizations & data custodians',
    text: 'A shared vocabulary for anyone responsible for identifying, safeguarding, and producing digital records in an investigation or dispute.',
  },
]

export default function AboutPage({ onNavigate }) {
  return (
    <div className="page container section about-page" id="about-top">
      <div className="section__heading">
        <span className="section__eyebrow">About PreservaLaw</span>
        <h1>Every Digital Detail Matters</h1>
        <p>
          PreservaLaw is an educational platform that makes digital evidence preservation clear,
          practical, and legally grounded—from first identification to courtroom readiness.
        </p>
      </div>

      <Card className="about-intro">
        <div className="about-intro__body">
          <Badge variant="accent">Our purpose</Badge>
          <p>
            PreservaLaw exists to close the gap between complex legal rules and everyday digital
            practice. It turns statutory requirements, court guidance, and forensic standards into
            concise explanations, realistic examples, and checklists that learners can actually use.
          </p>
        </div>
        <div className="about-intro__facts">
          <div><strong>{COMPLETABLE_LESSONS.length}</strong><span>Learning units</span></div>
          <div><strong>5</strong><span>Core principles</span></div>
          <div><strong>{VERIFIED_ON}</strong><span>Legal sources verified</span></div>
        </div>
      </Card>

      <section className="learn-divider" id="about-problem">
        <SectionHeading
          eyebrow="Problem statement"
          title="Digital preservation guidance is hard to navigate"
          subtitle="Legal information about digital preservation can be difficult to understand when presented in complex terms."
        />
        <div className="about-two-col">
          <Card title="The challenge">
            <p>
              Electronic records now underpin nearly every dispute and investigation, yet the rules
              governing them span statutes, procedural codes, judicial decisions, and technical
              standards. Without a clear path through that material, important steps are missed.
            </p>
          </Card>
          <Card title="Why it matters">
            <ul className="check-list">
              {PROBLEM_POINTS.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </Card>
        </div>
      </section>

      <section className="learn-divider" id="about-solution">
        <SectionHeading
          eyebrow="Solution"
          title="A clear, structured learning companion"
          subtitle="PreservaLaw makes essential digital-preservation legal concepts easier to learn through concise explanations and topic-specific references."
        />
        <Card>
          <p>
            The application organizes the subject into short lessons, practical examples, an
            interactive checklist, and a quick-reference library. Every legal reference is tied to
            verified primary sources, while topic-specific references point to international
            forensic standards. Learners can search across the entire library, bookmark important
            items, test themselves with a scored quiz, and track progress locally in the browser.
          </p>
          <p>
            The result is a single, calm workspace for understanding what to preserve, how to
            protect its integrity, and why each step matters for admissibility.
          </p>
        </Card>
      </section>

      <section className="learn-divider" id="about-objectives">
        <SectionHeading
          eyebrow="Objectives"
          title="What PreservaLaw aims to achieve"
          subtitle="Concrete learning outcomes that guide every page and tool in the application."
        />
        <div className="about-objectives">
          {OBJECTIVES.map((objective, index) => (
            <div key={objective} className="about-objective">
              <span className="about-objective__number">{String(index + 1).padStart(2, '0')}</span>
              <p>{objective}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="learn-divider" id="about-features">
        <SectionHeading
          eyebrow="Features"
          title="Built for study, review, and practice"
          subtitle="Tools that work together so you can learn, verify, and revisit essential concepts."
        />
        <div className="grid grid--3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} title={feature.title}>
              <p>{feature.text}</p>
              <button type="button" className="text-link about-feature__link" onClick={() => onNavigate(feature.page)}>
                Explore →
              </button>
            </Card>
          ))}
        </div>
      </section>

      <section className="learn-divider" id="about-users">
        <SectionHeading
          eyebrow="Intended users"
          title="Who PreservaLaw is for"
          subtitle="Designed for anyone who needs a reliable, plain-language grasp of digital evidence preservation."
        />
        <div className="grid grid--2">
          {INTENDED_USERS.map((user) => (
            <Card key={user.audience} title={user.audience}>
              <p>{user.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="learn-divider" id="about-scope">
        <SectionHeading
          eyebrow="Scope & responsibility"
          title="Educational, verified, and privacy-minded"
          subtitle="Clear boundaries so the guidance is used appropriately."
        />
        <Card>
          <ul className="check-list">
            <li>
              Educational overview based on official statutory texts, Supreme Court decisions, and
              recognized standards (NIST SP 800-86, ISO/IEC 27037, SWGDE); legal references verified
              on {VERIFIED_ON}.
            </li>
            <li>Not legal advice. For a live matter, consult qualified counsel and a forensic examiner.</li>
            <li>
              Fictional examples are illustrative only and do not describe real cases or parties.
            </li>
            <li>
              Profile, bookmarks, lesson completion, quiz history, and recently viewed items stay in
              this browser’s localStorage—no account or server upload is required.
            </li>
          </ul>
          <div className="detail-footer">
            <Button onClick={() => onNavigate('learn')}>Start Learning</Button>
            <Button variant="secondary" onClick={() => onNavigate('quick-reference')}>Open Quick Reference</Button>
            <Button variant="secondary" onClick={() => onNavigate('legal-awareness')}>Legal Awareness</Button>
          </div>
        </Card>
      </section>
    </div>
  )
}
