export const DOCUMENTATION_FIELDS = [
  { field: 'Evidence ID', description: 'Unique case/item identifier (e.g., EV-2026-041).' },
  { field: 'Description', description: 'Clear item details: type, make/model, size, color, serial/IMEI.' },
  { field: 'Source / location', description: 'Where and from whom the item was collected.' },
  { field: 'Collected by', description: 'Name/role of the person who collected it.' },
  { field: 'Date & time', description: 'Collection and handling timestamps with time zone.' },
  { field: 'Hash value', description: 'SHA-256 (or stronger) recorded at acquisition/verification.' },
  { field: 'Storage / seal', description: 'Storage location and tamper-evident seal number.' },
  { field: 'Notes', description: 'Condition, actions taken, and related reference numbers.' },
]

export const SAMPLE_RECORDS = [
  {
    id: 'EV-2026-041',
    description: 'USB flash drive, 64 GB, black, serial #SN-88421',
    source: 'Reception desk workstation, 2nd floor',
    collectedBy: 'Alex Morgan (Digital Forensics Analyst)',
    date: '2026-03-14 09:32 AM (UTC-05:00)',
    hash: 'SHA-256: 9f2c4a1b7d8e...b81e',
    storage: 'Locker B-12, Seal #SEAL-7731',
    notes: 'Forensic image created; original stored.',
  },
  {
    id: 'EV-2026-042',
    description: 'Smartphone, Model Z5, 128 GB, IMEI 356789110022334',
    source: 'Custodian: Jordan Lee (personal device, consented)',
    collectedBy: 'Sam Patel (Evidence Technician)',
    date: '2026-03-14 11:05 AM (UTC-05:00)',
    hash: 'SHA-256: a77d0c9e21fa...4d20',
    storage: 'Locker B-12, Seal #SEAL-7732',
    notes: 'Powered off; Faraday bag used for transport.',
  },
  {
    id: 'EV-2026-043',
    description: 'Email export (PST) — mailbox: j.lee@example.com',
    source: 'Mail server export, IT ticket #IT-5582',
    collectedBy: 'Riley Chen (IT Security)',
    date: '2026-03-15 02:18 PM (UTC-05:00)',
    hash: 'SHA-256: 5c1b8e44d2aa...90ff',
    storage: 'Encrypted evidence share /vault/case-2026-041/',
    notes: 'Full headers preserved; export hash verified.',
  },
]
