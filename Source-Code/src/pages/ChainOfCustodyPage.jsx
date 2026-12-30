import Card from '../components/Card'
import SectionHeading from '../components/SectionHeading'
import { COC_STEPS, COC_TRANSFERS } from '../data/chainOfCustody'
import { DOCUMENTATION_FIELDS, SAMPLE_RECORDS } from '../data/evidenceDocumentation'

const IMPORTANCE = [
  { title: 'Proves authenticity', text: 'Shows the evidence is the same item that was originally collected, not a substitute or altered copy.' },
  { title: 'Protects integrity', text: 'A clear record makes tampering, gaps, or unexplained handling easier to detect and explain.' },
  { title: 'Supports admissibility', text: 'Courts and investigators rely on custody records to decide whether evidence can be trusted.' },
  { title: 'Creates accountability', text: 'Every handler is named, so responsibility for the evidence is always clear.' },
]

const DOCUMENTATION = [
  'Unique evidence identifier and clear item description (make, model, serial number).',
  'Who collected it, when, where, and how (method/tool used).',
  'Hash values (e.g., SHA-256) recorded at collection and after imaging/transfer.',
  'Every transfer: date/time, from, to, purpose, and signatures/initials.',
  'Storage location, access controls, and tamper-evident seal numbers.',
  'Condition notes and any actions taken (imaging, analysis, return).',
]

export default function ChainOfCustodyPage() {
  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Evidence handling</span>
        <h1>Chain of Custody</h1>
        <p>How to track digital evidence from collection to courtroom so it remains trusted and defensible.</p>
      </div>

      <div className="coc-layout" id="coc-meaning">
        <Card title="What is chain of custody?" subtitle="Meaning">
          <p>
            Chain of custody is the chronological record of who collected, handled, transferred,
            examined, stored, and returned a piece of digital evidence.
          </p>
          <p>
            It answers four simple questions at every step: <strong>who</strong> had it,{' '}
            <strong>when</strong> they had it, <strong>where</strong> it was, and <strong>what</strong>{' '}
            they did with it (and why). A complete chain shows the evidence was controlled the whole time.
          </p>
        </Card>

        <Card title="Why it matters" subtitle="Importance">
          <div className="coc-importance-grid">
            {IMPORTANCE.map((item) => (
              <div key={item.title} className="coc-importance-item">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <SectionHeading
        eyebrow="What to record"
        title="Chain of custody documentation"
        subtitle="A good custody record is specific, contemporaneous, and complete."
      />
      <Card>
        <ul className="check-list">
          {DOCUMENTATION.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <div className="learn-divider" id="coc-documentation">
        <SectionHeading
          eyebrow="Evidence documentation"
          title="Sample documentation records"
          subtitle="Example records showing clear descriptions, dates, and identification details (fictional)."
        />
      </div>

      <Card title="Documentation fields to capture" subtitle="Quick reference">
        <div className="coc-table-wrap">
          <table className="coc-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>What to record</th>
              </tr>
            </thead>
            <tbody>
              {DOCUMENTATION_FIELDS.map((row) => (
                <tr key={row.field}>
                  <td><strong>{row.field}</strong></td>
                  <td>{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="doc-record-grid" id="coc-sample-records">
        {SAMPLE_RECORDS.map((record) => (
          <Card key={record.id} title={record.id} subtitle="Sample evidence record">
            <dl className="coc-details">
              <div className="coc-details__row"><dt>Description</dt><dd>{record.description}</dd></div>
              <div className="coc-details__row"><dt>Source / location</dt><dd>{record.source}</dd></div>
              <div className="coc-details__row"><dt>Collected by</dt><dd>{record.collectedBy}</dd></div>
              <div className="coc-details__row"><dt>Date / time</dt><dd>{record.date}</dd></div>
              <div className="coc-details__row"><dt>Hash</dt><dd className="meta-mono">{record.hash}</dd></div>
              <div className="coc-details__row"><dt>Storage</dt><dd>{record.storage}</dd></div>
              <div className="coc-details__row"><dt>Notes</dt><dd>{record.notes}</dd></div>
            </dl>
          </Card>
        ))}
      </div>

      <div className="learn-divider" id="coc-transfer-example">
        <SectionHeading
          eyebrow="Fictional example"
          title="Sample custody record (for learning only)"
          subtitle="A simplified example showing how one USB drive might be documented."
        />
      </div>

      <div className="coc-example">
        <Card title="Evidence details" subtitle="Fictional record — EV-2026-041">
          <dl className="coc-details">
            {COC_STEPS.map((row) => (
              <div key={row.label} className="coc-details__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card title="Transfer log" subtitle="Custody handoffs">
          <div className="coc-table-wrap">
            <table className="coc-table">
              <thead>
                <tr>
                  <th>Date / time</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Purpose</th>
                  <th>Seal</th>
                </tr>
              </thead>
              <tbody>
                {COC_TRANSFERS.map((row) => (
                  <tr key={`${row.when}-${row.to}`}>
                    <td>{row.when}</td>
                    <td>{row.from}</td>
                    <td>{row.to}</td>
                    <td>{row.purpose}</td>
                    <td>{row.seal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ref-muted coc-note">Note: This is a fictional example for education only, not legal advice or a real case record.</p>
        </Card>
      </div>
    </div>
  )
}
