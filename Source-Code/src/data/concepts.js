export const CONCEPTS = [
  {
    id: 'digital-evidence',
    title: 'What is Digital Evidence?',
    icon: 'file',
    plain: 'Any information stored or sent in digital form that can support a legal or investigative fact.',
    detail: 'Examples include emails, documents, photos, logs, hard drives, cloud records, and phone data. It must be preserved carefully because it can be changed easily.',
  },
  {
    id: 'authenticity',
    title: 'Authenticity',
    icon: 'shield',
    plain: 'Proof that the evidence is genuinely what it claims to be.',
    detail: 'Good records show where the evidence came from, who collected it, and that it was not swapped or tampered with.',
  },
  {
    id: 'integrity',
    title: 'Integrity',
    icon: 'hash',
    plain: 'Proof that the evidence has not been altered since it was collected.',
    detail: 'Investigators use cryptographic hashes (like SHA-256). If the hash matches later, the content is unchanged.',
  },
  {
    id: 'chain-of-custody',
    title: 'Chain of Custody',
    icon: 'link',
    plain: 'A clear timeline of everyone who handled the evidence.',
    detail: 'Each transfer records who, when, where, why, and how the evidence was stored. Gaps can make evidence hard to trust in court.',
  },
  {
    id: 'preservation-duty',
    title: 'Legal Hold',
    icon: 'lock',
    plain: 'A duty to keep relevant data when a dispute or investigation is expected.',
    detail: 'Normal deletion must pause. Losing data after this duty arises is called spoliation and can lead to penalties.',
  },
  {
    id: 'admissibility',
    title: 'Admissibility',
    icon: 'scale',
    plain: 'Whether a court will accept the evidence.',
    detail: 'Evidence is more likely to be admitted when it is relevant, authentic, reliable, and preserved using sound procedures.',
  },
]
