import Card from '../components/Card'
import SectionHeading from '../components/SectionHeading'
import { METADATA_FIELDS, METADATA_EXAMPLES, IMPORTANCE_POINTS } from '../data/metadata'

export default function MetadataPage() {
  return (
    <div className="page container section">
      <div className="section__heading">
        <span className="section__eyebrow">Evidence details</span>
        <h1>Metadata Learning</h1>
        <p>Metadata is the “data about data” that helps prove when a file was created, changed, and where it came from.</p>
      </div>

      <div className="meta-layout">
        <Card title="What is metadata?" subtitle="Meaning">
          <p>
            Metadata is information stored alongside a file that describes its properties and history.
            It can include the file name, type, size, owner, location, and timestamps.
          </p>
          <p>
            In digital evidence work, metadata provides context that the visible content alone cannot.
            Preserving it helps show a reliable timeline and supports authenticity.
          </p>
        </Card>

        <Card title="Why metadata matters" subtitle="Importance">
          <ul className="check-list">
            {IMPORTANCE_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div id="metadata-fields">
        <SectionHeading
          eyebrow="File properties"
          title="Common metadata fields"
          subtitle="What you see in file properties and why each field matters."
        />
      </div>
      <Card>
        <div className="coc-table-wrap">
          <table className="coc-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Example</th>
                <th>Why it matters</th>
              </tr>
            </thead>
            <tbody>
              {METADATA_FIELDS.map((field) => (
                <tr key={field.name}>
                  <td><strong>{field.name}</strong></td>
                  <td className="meta-mono">{field.example}</td>
                  <td>{field.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="learn-divider">
        <SectionHeading
          eyebrow="At a glance"
          title="Creation, modification, and file type examples"
          subtitle="Simple examples of how metadata looks for common evidence files."
        />
      </div>

      <div className="grid grid--2">
        {METADATA_EXAMPLES.map((item) => (
          <Card key={item.title} title={item.title} subtitle="Example properties">
            <dl className="coc-details">
              {item.rows.map(([label, value]) => (
                <div key={label} className="coc-details__row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        ))}
      </div>

      <Card title="Good practice" subtitle="Preserve metadata safely">
        <p>
          Avoid opening or re-saving original evidence files. Collect using forensically sound methods,
          keep original formats, record hashes, and work from verified copies so metadata stays intact.
        </p>
      </Card>
    </div>
  )
}
