import { TOPICS } from './topics'
import { CONCEPTS } from './concepts'
import { EVIDENCE_TYPES } from './evidenceTypes'
import { CASE_EXAMPLES } from './caseExamples'
import { PRESERVATION_STAGES } from './guide'
import { PRESERVATION_PRINCIPLES } from './preservationPrinciples'
import { HASH_POINTS, HASH_EXAMPLE } from './integrity'
import { METADATA_FIELDS, METADATA_EXAMPLES, IMPORTANCE_POINTS } from './metadata'
import { DOCUMENTATION_FIELDS, SAMPLE_RECORDS } from './evidenceDocumentation'
import { COC_STEPS, COC_TRANSFERS } from './chainOfCustody'
import {
  LEGAL_FRAMEWORK,
  BSA_PROVISIONS,
  RELATED_LAWS,
  LANDMARK_JUDGMENTS,
  LEGACY_REFERENCE,
  VERIFIED_SOURCES,
} from './legalAwareness'
import { STANDARDS } from './standards'
import { GLOSSARY_TERMS } from './glossary'

const asText = (...parts) =>
  parts
    .flat(Infinity)
    .filter((part) => typeof part === 'string' || typeof part === 'number')
    .join(' ')

const entries = []

const add = (entry) => entries.push(entry)

TOPICS.forEach((topic) =>
  add({
    id: `topic-${topic.id}`,
    title: topic.title,
    type: 'Topic',
    category: topic.category,
    text: asText(topic.summary, topic.explanation, topic.example, topic.references),
    page: 'learn',
    sectionId: 'topic-explorer',
    topicId: topic.id,
    completable: true,
  }),
)

CONCEPTS.forEach((concept) =>
  add({
    id: `definition-${concept.id}`,
    title: concept.title,
    type: 'Definition',
    category: 'Core concepts',
    text: asText(concept.plain, concept.detail),
    page: 'learn',
    sectionId: 'core-concepts',
    completable: true,
  }),
)

EVIDENCE_TYPES.forEach((item) =>
  add({
    id: `evidence-${item.id}`,
    title: item.title,
    type: 'Guide',
    category: 'Evidence types',
    text: asText(item.summary, item.points),
    page: 'learn',
    sectionId: 'evidence-types',
    completable: true,
  }),
)

CASE_EXAMPLES.forEach((item) =>
  add({
    id: `example-${item.id}`,
    title: item.title,
    type: 'Example',
    category: 'Fictional case example',
    text: asText(item.situation, item.applies, item.actions, item.lesson),
    page: 'learn',
    sectionId: 'case-examples',
    completable: true,
  }),
)

PRESERVATION_PRINCIPLES.forEach((item) =>
  add({
    id: `principle-${item.id}`,
    title: item.title,
    type: 'Guide',
    category: 'Preservation principles',
    text: asText(item.summary, item.points),
    page: 'preservation',
    sectionId: 'core-principles',
    completable: true,
  }),
)

HASH_POINTS.forEach((item) =>
  add({
    id: `integrity-${item.title}`,
    title: item.title,
    type: 'Definition',
    category: 'Data integrity',
    text: item.text,
    page: 'preservation',
    sectionId: 'data-integrity',
    completable: true,
  }),
)

add({
  id: 'integrity-example',
  title: 'Hash comparison example',
  type: 'Guide',
  category: 'Data integrity',
  text: asText(HASH_EXAMPLE.original, HASH_EXAMPLE.unchanged, HASH_EXAMPLE.changed),
  page: 'preservation',
  sectionId: 'data-integrity',
  completable: true,
})

PRESERVATION_STAGES.forEach((stage) => {
  stage.items.forEach((item) =>
    add({
      id: `checklist-${item.id}`,
      title: item.text,
      type: 'Guide',
      category: stage.title,
      text: asText(stage.title, item.text),
      page: 'preservation',
      sectionId: 'preservation-checklist',
    }),
  )
})

METADATA_FIELDS.forEach((item) =>
  add({
    id: `metadata-field-${item.name}`,
    title: item.name,
    type: 'Definition',
    category: 'Metadata',
    text: asText(item.example, item.why),
    page: 'metadata',
    sectionId: 'metadata-fields',
  }),
)

METADATA_EXAMPLES.forEach((item) =>
  add({
    id: `metadata-example-${item.title}`,
    title: item.title,
    type: 'Example',
    category: 'Metadata',
    text: asText(item.rows),
    page: 'metadata',
    sectionId: 'metadata-examples',
  }),
)

IMPORTANCE_POINTS.forEach((point, index) =>
  add({
    id: `metadata-importance-${index}`,
    title: 'Why metadata matters',
    type: 'Guide',
    category: 'Metadata',
    text: point,
    page: 'metadata',
    sectionId: 'metadata-importance',
  }),
)

add({
  id: 'coc-meaning',
  title: 'What is chain of custody?',
  type: 'Definition',
  category: 'Chain of Custody',
  text: 'Chronological record of who collected, handled, transferred, examined, stored, and returned digital evidence: who, when, where, and what was done.',
  page: 'chain-of-custody',
  sectionId: 'coc-meaning',
})

DOCUMENTATION_FIELDS.forEach((item) =>
  add({
    id: `coc-field-${item.field}`,
    title: item.field,
    type: 'Guide',
    category: 'Evidence documentation',
    text: item.description,
    page: 'chain-of-custody',
    sectionId: 'coc-documentation',
  }),
)

SAMPLE_RECORDS.forEach((record) =>
  add({
    id: `coc-record-${record.id}`,
    title: `Sample record ${record.id}`,
    type: 'Example',
    category: 'Evidence documentation',
    text: asText(record.description, record.source, record.collectedBy, record.date, record.hash, record.storage, record.notes),
    page: 'chain-of-custody',
    sectionId: 'coc-sample-records',
  }),
)

COC_STEPS.forEach((step) =>
  add({
    id: `coc-step-${step.label}`,
    title: step.label,
    type: 'Example',
    category: 'Sample custody record',
    text: step.value,
    page: 'chain-of-custody',
    sectionId: 'coc-transfer-example',
  }),
)

COC_TRANSFERS.forEach((transfer, index) =>
  add({
    id: `coc-transfer-${index}`,
    title: `Custody transfer: ${transfer.from} → ${transfer.to}`,
    type: 'Example',
    category: 'Transfer log',
    text: asText(transfer.when, transfer.purpose, transfer.seal),
    page: 'chain-of-custody',
    sectionId: 'coc-transfer-example',
  }),
)

LEGAL_FRAMEWORK.forEach((item) =>
  add({
    id: `legal-framework-${item.act}`,
    title: item.act,
    type: 'Legal reference',
    category: item.role,
    text: asText(item.replaces, item.detail),
    page: 'legal-awareness',
    sectionId: 'legal-framework',
    completable: true,
  }),
)

BSA_PROVISIONS.forEach((item) =>
  add({
    id: `legal-bsa-${item.section}`,
    title: `${item.section} — ${item.title}`,
    type: 'Legal reference',
    category: 'Bharatiya Sakshya Adhiniyam, 2023',
    text: item.detail,
    page: 'legal-awareness',
    sectionId: 'legal-bsa',
    completable: true,
  }),
)

RELATED_LAWS.forEach((item) =>
  add({
    id: `legal-related-${item.source}`,
    title: item.source,
    type: 'Legal reference',
    category: 'Supporting law & rules',
    text: item.detail,
    page: 'legal-awareness',
    sectionId: 'legal-related',
    completable: true,
  }),
)

LANDMARK_JUDGMENTS.forEach((item) =>
  add({
    id: `legal-case-${item.citation}`,
    title: item.case,
    type: 'Legal reference',
    category: `Supreme Court of India · ${item.citation}`,
    text: item.principle,
    page: 'legal-awareness',
    sectionId: 'legal-judgments',
    completable: true,
  }),
)

add({
  id: 'legal-legacy',
  title: LEGACY_REFERENCE.title,
  type: 'Legal reference',
  category: 'Old law',
  text: LEGACY_REFERENCE.text,
  page: 'legal-awareness',
  sectionId: 'legal-transition',
  completable: true,
})

VERIFIED_SOURCES.forEach((source, index) =>
  add({
    id: `legal-source-${index}`,
    title: `Verified source ${index + 1}`,
    type: 'Legal reference',
    category: 'Official sources',
    text: source,
    page: 'legal-awareness',
    sectionId: 'legal-sources',
  }),
)

STANDARDS.forEach((item) =>
  add({
    id: `standard-${item.code}`,
    title: item.code,
    type: 'Standard',
    category: 'International standards',
    text: asText(item.title, item.detail),
    page: 'resources',
    sectionId: 'resources-standards',
  }),
)

GLOSSARY_TERMS.forEach((item) =>
  add({
    id: `glossary-${item.term}`,
    title: item.term,
    type: 'Definition',
    category: `Glossary · ${item.category}`,
    text: item.definition,
    page: 'glossary',
    sectionId: 'glossary-top',
    completable: true,
  }),
)

add({
  id: 'about',
  title: 'About PreservaLaw',
  type: 'Guide',
  category: 'About this project',
  text: 'Problem statement, solution, objectives, features, and intended users of PreservaLaw.',
  page: 'about',
  sectionId: 'about-top',
})

add({
  id: 'profile',
  title: 'User profile',
  type: 'Guide',
  category: 'Learning tools',
  text: 'Local learner profile with user details, learning history, bookmarks, and quiz performance.',
  page: 'profile',
  sectionId: 'profile-top',
})

add({
  id: 'quick-reference',
  title: 'Quick reference library',
  type: 'Guide',
  category: 'Learning tools',
  text: 'Important definitions, preservation principles, and concise topic summaries in one searchable, printable sheet.',
  page: 'quick-reference',
  sectionId: 'quick-reference-top',
})

export const SEARCH_INDEX = entries
export const COMPLETABLE_LESSONS = entries.filter((entry) => entry.completable)
export const LESSON_BY_ID = new Map(entries.map((entry) => [entry.id, entry]))

export function searchContent(query, limit = 8) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)

  return SEARCH_INDEX.map((entry) => {
    const title = entry.title.toLowerCase()
    const haystack = `${title} ${entry.type.toLowerCase()} ${entry.category.toLowerCase()} ${entry.text.toLowerCase()}`
    if (!terms.every((term) => haystack.includes(term))) return null

    let score = 0
    if (title === q) score += 100
    if (title.startsWith(q)) score += 50
    if (title.includes(q)) score += 30
    terms.forEach((term) => {
      if (title.includes(term)) score += 12
      if (entry.category.toLowerCase().includes(term)) score += 6
      if (entry.text.toLowerCase().includes(term)) score += 2
    })
    return { ...entry, score }
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, limit)
}
