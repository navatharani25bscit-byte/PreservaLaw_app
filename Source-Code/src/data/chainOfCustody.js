export const COC_STEPS = [
  { label: 'Collected by', value: 'Alex Morgan, Digital Forensics Analyst' },
  { label: 'Date / time', value: '2026-03-14 09:32 AM (UTC-05:00)' },
  { label: 'Evidence ID', value: 'EV-2026-041' },
  { label: 'Item description', value: 'USB flash drive, 64 GB, black, serial #SN-88421' },
  { label: 'Source / location', value: 'Reception desk workstation, 2nd floor' },
  { label: 'SHA-256 hash', value: '9f2c4a1b7d8e...b81e (verified at acquisition)' },
  { label: 'Stored in', value: 'Evidence locker B-12, tamper-evident seal #SEAL-7731' },
]

export const COC_TRANSFERS = [
  { when: '2026-03-14 09:45 AM', from: 'Alex Morgan', to: 'Evidence Locker B-12', purpose: 'Secure storage after imaging', seal: 'SEAL-7731' },
  { when: '2026-03-16 10:10 AM', from: 'Evidence Locker B-12', to: 'Jordan Lee (Examiner)', purpose: 'Forensic analysis', seal: 'SEAL-7731 → SEAL-7790' },
  { when: '2026-03-18 04:20 PM', from: 'Jordan Lee (Examiner)', to: 'Evidence Locker B-12', purpose: 'Return after analysis', seal: 'SEAL-7790' },
]
