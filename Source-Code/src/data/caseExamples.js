export const CASE_EXAMPLES = [
  {
    id: 'workplace-email',
    title: 'Workplace Email Dispute',
    situation: 'A company anticipates litigation after an employee reports harassment. Relevant emails may be auto-deleted by retention policies.',
    applies: ['Legal Hold', 'Documentation', 'Integrity'],
    actions: [
      'Issue a written legal hold to custodians and IT to suspend mailbox deletion.',
      'Export mailboxes in a defensible format with full headers and attachments.',
      'Record SHA-256 hashes of exports and log who handled the data and when.',
    ],
    lesson: 'Preservation duty starts before a lawsuit is filed; failing to pause deletion can look like spoliation.',
  },
  {
    id: 'phone-photo',
    title: 'Photo from a Mobile Phone',
    situation: 'A bystander photo may show a key event, but sharing it through messaging apps can strip metadata.',
    applies: ['Metadata', 'Chain of Custody', 'Integrity'],
    actions: [
      'Collect the original image file (not a screenshot) to retain EXIF timestamps and device data.',
      'Document who took it, when it was collected, and the device/source.',
      'Hash the original file and store a verified working copy for review.',
    ],
    lesson: 'Original files preserve metadata and integrity; copies made casually can lose critical context.',
  },
  {
    id: 'cctv-video',
    title: 'CCTV Video Overwrite',
    situation: 'A store’s security system overwrites footage every 7 days after an incident is reported.',
    applies: ['Identification', 'Secure Storage', 'Documentation'],
    actions: [
      'Identify the exact camera, time window, and DVR/NVR system immediately.',
      'Export the native video with system clock/time zone noted and document the method.',
      'Store the export in access-controlled media and hash it to confirm no edits.',
    ],
    lesson: 'Time-sensitive identification prevents silent loss when systems auto-overwrite evidence.',
  },
  {
    id: 'social-post',
    title: 'Deleted Social Media Post',
    situation: 'A public post relevant to a dispute is edited, then deleted by the account owner.',
    applies: ['Identification', 'Documentation', 'Integrity'],
    actions: [
      'Capture the URL, handle, post ID, timestamp, and full visible context.',
      'Use defensible capture (screenshot plus native export/API where available).',
      'Record the collector and capture time; preserve the capture file with a hash.',
    ],
    lesson: 'Online evidence is volatile—prompt, well-documented capture preserves what the court can evaluate.',
  },
]
