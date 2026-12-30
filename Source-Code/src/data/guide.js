export const PRESERVATION_STAGES = [
  {
    id: 'duty',
    title: 'Stage 1 — Recognize the preservation duty',
    items: [
      { id: 'duty-identify', text: 'Identify custodians and potential sources of relevant digital evidence.' },
      { id: 'duty-hold', text: 'Issue a written legal hold and suspend routine auto-deletion.' },
      { id: 'duty-scope', text: 'Define scope: devices, accounts, cloud storage, date ranges, and file types.' },
    ],
  },
  {
    id: 'acquire',
    title: 'Stage 2 — Acquire without altering',
    items: [
      { id: 'acq-writeblocker', text: 'Use a write blocker or forensic workstation before touching original media.' },
      { id: 'acq-image', text: 'Create a verified bit-for-bit forensic image rather than dragging files.' },
      { id: 'acq-metadata', text: 'Preserve native metadata and record system time-zone settings.' },
    ],
  },
  {
    id: 'verify',
    title: 'Stage 3 — Verify integrity and custody',
    items: [
      { id: 'ver-hash', text: 'Compute and record SHA-256 hashes of originals and images.' },
      { id: 'ver-custody', text: 'Log collector name, timestamps, serial numbers, and tool versions.' },
      { id: 'ver-seal', text: 'Label, seal, and store evidence in access-controlled, tamper-evident storage.' },
    ],
  },
]
