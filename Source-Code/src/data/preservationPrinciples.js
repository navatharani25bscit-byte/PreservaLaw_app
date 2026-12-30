export const PRESERVATION_PRINCIPLES = [
  {
    id: 'identification',
    title: 'Identification',
    icon: 'search',
    summary: 'Recognize potential digital evidence early and define what must be preserved.',
    points: [
      'Identify relevant devices, accounts, cloud services, logs, and people (custodians).',
      'Determine the time range, file types, and systems likely to contain evidence.',
      'Act quickly—digital data can be overwritten, rotated, or deleted automatically.',
    ],
  },
  {
    id: 'documentation',
    title: 'Documentation',
    icon: 'doc',
    summary: 'Record every action so the evidence story is clear and defensible.',
    points: [
      'Document who collected evidence, when, where, and which tools or methods were used.',
      'Capture device identifiers, serial numbers, file paths, and system settings (including time zone).',
      'Keep a contemporaneous log of transfers, access, and analysis steps.',
    ],
  },
  {
    id: 'integrity',
    title: 'Integrity',
    icon: 'shield',
    summary: 'Prove the evidence has not been changed from the moment it was collected.',
    points: [
      'Create cryptographic hashes (e.g., SHA-256) at acquisition and verify them after copying.',
      'Use write blockers and forensic images to avoid altering original media.',
      'Store hash values with the case record so anyone can re-verify authenticity.',
    ],
  },
  {
    id: 'secure-storage',
    title: 'Secure Storage',
    icon: 'lock',
    summary: 'Protect evidence from tampering, loss, unauthorized access, and damage.',
    points: [
      'Store originals and images in access-controlled, tamper-evident locations or encrypted repositories.',
      'Limit access to authorized personnel and maintain access logs.',
      'Keep verified backups and protect media from environmental or physical harm.',
    ],
  },
  {
    id: 'preservation-principles',
    title: 'Preservation Principles',
    icon: 'scale',
    summary: 'Apply consistent rules that keep evidence reliable and legally defensible.',
    points: [
      'Preserve the original whenever possible; work only from verified copies.',
      'Maintain chain of custody, minimize handling, and follow accepted forensic standards.',
      'Preserve context and metadata—not just file contents—so evidence remains meaningful.',
    ],
  },
]
