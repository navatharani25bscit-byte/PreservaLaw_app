import Badge from '../components/Badge'
import BookmarkButton from '../components/BookmarkButton'
import Card from '../components/Card'
import SectionHeading from '../components/SectionHeading'
import {
  VERIFIED_ON,
  LEGAL_FRAMEWORK,
  BSA_PROVISIONS,
  RELATED_LAWS,
  LANDMARK_JUDGMENTS,
  LEGACY_REFERENCE,
  PRACTICAL_TAKEAWAYS,
  VERIFIED_SOURCES,
} from '../data/legalAwareness'

export default function LegalAwarenessPage({ bookmarks = [], onToggleBookmark }) {
  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Legal awareness · India</span>
        <h1>Digital Evidence Laws in India</h1>
        <p>
          A verified guide to the statutes, rules, and Supreme Court decisions shaping how digital
          evidence is collected, preserved, and proved.
        </p>
      </div>

      <div className="legal-notice">
        <Badge variant="accent">Verified {VERIFIED_ON}</Badge>
        <p>
          Educational overview based on official statutory texts and Supreme Court decisions; not
          legal advice. For a live matter, consult qualified counsel and a forensic examiner.
        </p>
      </div>

      <div id="legal-framework">
        <SectionHeading
          eyebrow="Current framework"
          title="In force since 1 July 2024"
          subtitle="Three principal Acts replaced the older colonial-era codes and now govern digital evidence in India."
        />
      </div>
      <div className="grid grid--3">
        {LEGAL_FRAMEWORK.map((item) => (
          <Card
            key={item.act}
            title={item.act}
            subtitle={`${item.role} · replaces ${item.replaces}`}
            action={
              <BookmarkButton
                bookmarkId={`legal-framework-${item.act}`}
                title={item.act}
                bookmarks={bookmarks}
                onToggleBookmark={onToggleBookmark}
              />
            }
          >
            <p>{item.detail}</p>
          </Card>
        ))}
      </div>

      <div className="learn-divider" id="legal-bsa">
        <SectionHeading
          eyebrow="Bharatiya Sakshya Adhiniyam, 2023"
          title="How electronic records are proved"
          subtitle="Sections 2, 57, 61–63 and the Schedule set the evidentiary rules for digital records."
        />
      </div>
      <Card>
        <div className="coc-table-wrap">
          <table className="coc-table">
            <thead>
              <tr>
                <th>Provision</th>
                <th>Rule</th>
                <th>What it means</th>
                <th>Save</th>
              </tr>
            </thead>
            <tbody>
              {BSA_PROVISIONS.map((item) => (
                <tr key={item.section}>
                  <td><strong className="meta-mono">{item.section}</strong></td>
                  <td><strong>{item.title}</strong></td>
                  <td>{item.detail}</td>
                  <td>
                    <BookmarkButton
                      bookmarkId={`legal-bsa-${item.section}`}
                      title={`${item.section} — ${item.title}`}
                      bookmarks={bookmarks}
                      onToggleBookmark={onToggleBookmark}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="learn-divider" id="legal-related">
        <SectionHeading
          eyebrow="Supporting law & rules"
          title="Related Indian legal provisions"
          subtitle="Definitions, recognition, investigation powers, data protection, and log-retention duties."
        />
      </div>
      <div className="grid grid--2">
        {RELATED_LAWS.map((item) => (
          <Card
            key={item.source}
            title={item.source}
            action={
              <BookmarkButton
                bookmarkId={`legal-related-${item.source}`}
                title={item.source}
                bookmarks={bookmarks}
                onToggleBookmark={onToggleBookmark}
              />
            }
          >
            <p>{item.detail}</p>
          </Card>
        ))}
      </div>

      <div className="learn-divider" id="legal-judgments">
        <SectionHeading
          eyebrow="Supreme Court of India"
          title="Landmark decisions"
          subtitle="How the courts have interpreted electronic-evidence certificates and hash values."
        />
      </div>
      <div className="legal-case-grid">
        {LANDMARK_JUDGMENTS.map((item) => (
          <Card
            key={item.case}
            title={item.case}
            subtitle={item.citation}
            action={
              <BookmarkButton
                bookmarkId={`legal-case-${item.citation}`}
                title={item.case}
                bookmarks={bookmarks}
                onToggleBookmark={onToggleBookmark}
              />
            }
          >
            <p>{item.principle}</p>
          </Card>
        ))}
      </div>

      <div className="learn-divider" id="legal-transition">
        <SectionHeading
          eyebrow="Transition from old law"
          title="Pre-1 July 2024 proceedings"
          subtitle="Why older Section 65B references still appear in textbooks and case files."
        />
      </div>
      <Card
        title={LEGACY_REFERENCE.title}
        action={
          <BookmarkButton
            bookmarkId="legal-legacy"
            title={LEGACY_REFERENCE.title}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
          />
        }
      >
        <p>{LEGACY_REFERENCE.text}</p>
      </Card>

      <div className="learn-divider">
        <SectionHeading
          eyebrow="From law to practice"
          title="What good preservation supports"
          subtitle="Practical habits that line up with the statutory requirements above."
        />
      </div>
      <Card>
        <ul className="check-list">
          {PRACTICAL_TAKEAWAYS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <div className="learn-divider" id="legal-sources">
        <SectionHeading
          eyebrow="Verification"
          title="Official sources checked"
          subtitle={`References verified against primary Indian legal sources on ${VERIFIED_ON}.`}
        />
      </div>
      <Card>
        <ul className="legal-source-list">
          {VERIFIED_SOURCES.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
