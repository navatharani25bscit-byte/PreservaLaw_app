export const HASH_POINTS = [
  {
    title: 'What is a hash value?',
    text: 'A hash value is a fixed-length digital fingerprint created by an algorithm (such as SHA-256). The same file always produces the same hash; even a one-bit change produces a completely different hash.',
  },
  {
    title: 'How hashes prove file integrity',
    text: 'Record the hash when evidence is collected, then recalculate it after copying, transfer, or storage. If the values match, the file is identical. If they differ, the file was altered or corrupted.',
  },
  {
    title: 'Why originals must remain reliable',
    text: 'Courts and investigators depend on original digital evidence to be trustworthy. Preserving originals, using write blockers, working from verified copies, and documenting hash checks protects authenticity and prevents wrongful conclusions.',
  },
]

export const HASH_EXAMPLE = {
  original: { label: 'Original file (evidence.jpg)', hash: '3b7f...a91c' },
  unchanged: { label: 'Verified copy (same content)', hash: '3b7f...a91c', status: 'Match — integrity confirmed' },
  changed: { label: 'Altered file (1 pixel changed)', hash: 'e02d...44ff', status: 'Mismatch — integrity broken' },
}
