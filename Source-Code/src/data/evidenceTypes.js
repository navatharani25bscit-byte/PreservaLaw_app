export const EVIDENCE_TYPES = [
  {
    id: 'emails',
    title: 'Emails',
    icon: 'mail',
    summary: 'Messages sent through email systems that can show communication, intent, and timelines.',
    points: [
      'Preserve full headers (From, To, Date, Message-ID, routing) — not just the message body.',
      'Keep attachments with the original message and record mailbox/account source.',
      'Export in a defensible format (e.g., PST/EML/PDF with metadata) and hash the export.',
    ],
  },
  {
    id: 'messages',
    title: 'Messages',
    icon: 'chat',
    summary: 'Text, chat, and instant messages from SMS, messaging apps, or collaboration tools.',
    points: [
      'Capture sender/recipient identifiers, timestamps, and thread context.',
      'Preserve attachments, reactions, edits, and deletion notices where available.',
      'Document the collection method and device/app version to support authenticity.',
    ],
  },
  {
    id: 'photographs',
    title: 'Photographs',
    icon: 'photo',
    summary: 'Digital images that can document events, locations, objects, or conditions.',
    points: [
      'Keep original files to retain EXIF metadata (date, device, GPS when present).',
      'Avoid re-saving or editing originals; work from verified copies.',
      'Record who took the photo, when, and how it was collected and stored.',
    ],
  },
  {
    id: 'videos',
    title: 'Videos',
    icon: 'video',
    summary: 'Moving image and audio recordings from cameras, phones, CCTV, or screen captures.',
    points: [
      'Preserve the native file, codec details, and embedded timestamps/audio tracks.',
      'Maintain a hash of the original file to prove it was not trimmed or altered.',
      'Note frame rate, resolution, and system clock accuracy when relevant.',
    ],
  },
  {
    id: 'documents',
    title: 'Documents',
    icon: 'doc',
    summary: 'Digital files such as contracts, reports, spreadsheets, and PDFs.',
    points: [
      'Preserve original formats and metadata (author, created/modified dates, versions).',
      'Track version history and access logs in document management systems.',
      'Collect related drafts and comments when they may show intent or changes.',
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media Evidence',
    icon: 'social',
    summary: 'Posts, comments, profiles, likes, and direct messages from social platforms.',
    points: [
      'Capture URLs, account handles, post IDs, timestamps, and visible context.',
      'Use defensible capture (screenshots plus native export/API where possible).',
      'Record the collector and capture time; content can be edited or deleted quickly.',
    ],
  },
]
