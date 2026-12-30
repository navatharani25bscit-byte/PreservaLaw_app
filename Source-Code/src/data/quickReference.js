import { GLOSSARY_TERMS } from './glossary'
import { PRESERVATION_PRINCIPLES } from './preservationPrinciples'
import { TOPICS } from './topics'
import { LESSON_BY_ID } from './searchIndex'

const KEY_TERMS = new Set([
  'Admissibility',
  'Authenticity',
  'Bit-for-bit image',
  'Bharatiya Sakshya Adhiniyam (BSA), 2023',
  'CERT-In Directions (2022)',
  'Chain of Custody',
  'Digital Evidence',
  'Digital Personal Data Protection Act (DPDP), 2023',
  'EXIF Metadata',
  'Forensic Imaging',
  'Hash Value',
  'Integrity',
  'Legal Hold',
  'Metadata',
  'Primary Evidence',
  'Schedule Certificate (BSA Section 63(4))',
  'Spoliation',
  'Timestamp',
  'Volatile Data',
  'Write Blocker',
])

export const QUICK_DEFINITIONS = GLOSSARY_TERMS.filter((item) => KEY_TERMS.has(item.term)).map((item) => ({
  id: `definition-${item.term}`,
  kind: 'Definition',
  title: item.term,
  category: item.category,
  text: item.definition,
  linkId: `glossary-${item.term}`,
  link: LESSON_BY_ID.get(`glossary-${item.term}`),
}))

export const QUICK_PRINCIPLES = PRESERVATION_PRINCIPLES.map((item) => ({
  id: `principle-${item.id}`,
  kind: 'Preservation principle',
  title: item.title,
  category: 'Core principle',
  text: item.summary,
  details: item.points,
  linkId: `principle-${item.id}`,
  link: LESSON_BY_ID.get(`principle-${item.id}`),
}))

export const QUICK_TOPICS = TOPICS.map((item) => ({
  id: `topic-${item.id}`,
  kind: 'Topic summary',
  title: item.title,
  category: item.category,
  text: item.summary,
  linkId: `topic-${item.id}`,
  link: LESSON_BY_ID.get(`topic-${item.id}`),
}))

export const QUICK_REFERENCE_ITEMS = [
  ...QUICK_DEFINITIONS,
  ...QUICK_PRINCIPLES,
  ...QUICK_TOPICS,
]

export const QUICK_REFERENCE_KINDS = ['Definition', 'Preservation principle', 'Topic summary']
