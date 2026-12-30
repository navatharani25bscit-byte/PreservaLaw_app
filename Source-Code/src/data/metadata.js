export const METADATA_FIELDS = [
  { name: 'File name', example: 'incident-report.pdf', why: 'Identifies the item and helps connect it to other records.' },
  { name: 'File type / format', example: '.jpg (JPEG image), .pdf, .docx', why: 'Determines how it can be opened and which tools can preserve it safely.' },
  { name: 'File size', example: '2.4 MB (2,457,600 bytes)', why: 'Unexpected size changes can indicate alteration or incomplete copying.' },
  { name: 'Created date', example: '2026-03-10 08:14:22', why: 'Shows when the file was first created on that system or media.' },
  { name: 'Modified date', example: '2026-03-12 16:03:09', why: 'Shows the last time content was changed; key for timelines.' },
  { name: 'Accessed date', example: '2026-03-14 09:30:01', why: 'Can indicate when the file was last opened (behavior varies by system).' },
  { name: 'Author / owner', example: 'alex.morgan', why: 'Helps attribute who created or owns the file.' },
  { name: 'Origin / path', example: 'C:\\Evidence\\PhoneBackup\\IMG_2041.jpg', why: 'Documents where the file came from and its context.' },
  { name: 'Hash (SHA-256)', example: '9f2c4a1b...b81e', why: 'A fingerprint to prove the file has not changed.' },
]

export const METADATA_EXAMPLES = [
  {
    title: 'Photograph (IMG_2041.jpg)',
    rows: [
      ['Type', 'JPEG image (.jpg)'],
      ['Created', '2026-03-10 08:14:22'],
      ['Modified', '2026-03-10 08:14:22'],
      ['Camera', 'PhoneCam X (example)'],
      ['GPS', 'Present (should be preserved)'],
    ],
  },
  {
    title: 'Document (contract-v3.docx)',
    rows: [
      ['Type', 'Word document (.docx)'],
      ['Created', '2026-02-01 11:02:00'],
      ['Modified', '2026-03-12 16:03:09'],
      ['Author', 'jordan.lee'],
      ['Revision', '3 (version history available)'],
    ],
  },
]

export const IMPORTANCE_POINTS = [
  'Builds timelines: created/modified dates help show when events happened.',
  'Supports authenticity: owner, origin, and device details help prove where evidence came from.',
  'Protects integrity: hashes and size help detect changes or tampering.',
  'Preserves context: a file without its metadata can lose meaning or be challenged in court.',
  'Prevents mistakes: handling files the wrong way can overwrite metadata (e.g., copying instead of imaging).',
]
