export const GLOSSARY_TERMS = [
  {
    term: 'Admissibility',
    category: 'Legal',
    definition: 'Whether a court will accept a piece of evidence so it can be considered in deciding a case.',
  },
  {
    term: 'Authenticity',
    category: 'Evidence',
    definition: 'Proof that evidence is genuinely what it claims to be and has not been substituted or forged.',
  },
  {
    term: 'Bit-for-bit image',
    category: 'Acquisition',
    definition: 'An exact copy of every bit of a storage device, including unused and deleted data, made without changing the original.',
  },
  {
    term: 'Bharatiya Nyaya Sanhita (BNS), 2023',
    category: 'Indian Law',
    definition: 'Act 45 of 2023 defining criminal offences; in force from 1 July 2024, replacing the Indian Penal Code, 1860.',
  },
  {
    term: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023',
    category: 'Indian Law',
    definition: 'Act 46 of 2023 governing criminal procedure, including production, search, and seizure of electronic evidence; in force from 1 July 2024.',
  },
  {
    term: 'Bharatiya Sakshya Adhiniyam (BSA), 2023',
    category: 'Indian Law',
    definition: 'Act 47 of 2023 governing evidence, including electronic and digital records (Sections 2, 57, 61–63); in force from 1 July 2024, replacing the Indian Evidence Act, 1872.',
  },
  {
    term: 'CERT-In Directions (2022)',
    category: 'Indian Law',
    definition: 'Directions under Section 70B(6) of the IT Act requiring 180-day log retention within India, synchronized system clocks, and six-hour reporting of specified cyber incidents.',
  },
  {
    term: 'Chain of Custody',
    category: 'Evidence',
    definition: 'A chronological record of who collected, handled, transferred, examined, and stored evidence, showing who had it, when, where, and why.',
  },
  {
    term: 'Computer Output',
    category: 'Legal',
    definition: 'Information from an electronic record printed on paper or stored/copied on media, which BSA Section 63 treats as a document when its conditions are met.',
  },
  {
    term: 'Custodian',
    category: 'Legal',
    definition: 'A person or organization that has control of relevant data or devices and is responsible for preserving it under a legal hold.',
  },
  {
    term: 'Digital Evidence',
    category: 'Evidence',
    definition: 'Any information stored, received, or sent in digital form that can support a legal or investigative fact, such as emails, photos, logs, or phone data.',
  },
  {
    term: 'Digital Personal Data Protection Act (DPDP), 2023',
    category: 'Indian Law',
    definition: 'Act 22 of 2023 regulating processing of digital personal data, including consent (Section 6), security safeguards (Section 8(5)), and retention where required by law (Section 8(7)).',
  },
  {
    term: 'Digital Signature',
    category: 'Technical',
    definition: 'Authentication of an electronic record using a cryptographic key pair and hash function, recognized under Section 3 of the IT Act, 2000.',
  },
  {
    term: 'Evidence Documentation',
    category: 'Evidence',
    definition: 'Recording an item’s unique ID, description, source, collector, date/time, hash value, storage, and handling notes.',
  },
  {
    term: 'EXIF Metadata',
    category: 'Technical',
    definition: 'Embedded information in image files such as date, camera/device model, and sometimes GPS location; often lost when files are re-saved or screenshot.',
  },
  {
    term: 'Forensic Imaging',
    category: 'Acquisition',
    definition: 'Creating a verifiable bit-by-bit copy of storage media using write blocking so the original is not modified.',
  },
  {
    term: 'Hash Value',
    category: 'Technical',
    definition: 'A fixed-length digital fingerprint (e.g., SHA-256) of a file; identical data yields the same hash, while any change yields a different one.',
  },
  {
    term: 'Identification',
    category: 'Preservation',
    definition: 'Recognizing potential evidence early—devices, accounts, logs, custodians, time ranges—before it is overwritten or deleted.',
  },
  {
    term: 'Indian Evidence Act, 1872 (Sections 65A & 65B)',
    category: 'Indian Law',
    definition: 'The former evidence law governing electronic records until 1 July 2024; Sections 65A/65B correspond to BSA Sections 62/63 and remain relevant to pre-July 2024 proceedings.',
  },
  {
    term: 'Information Technology Act, 2000',
    category: 'Indian Law',
    definition: 'Defines "electronic record" (Section 2(1)(t)), provides digital signature authentication (Section 3), legal recognition (Section 4), and covers cyber offences and CERT-In.',
  },
  {
    term: 'Integrity',
    category: 'Evidence',
    definition: 'Proof that evidence has not been altered since collection, usually shown by comparing cryptographic hashes.',
  },
  {
    term: 'Legal Hold',
    category: 'Legal',
    definition: 'A written instruction to suspend routine deletion and preserve potentially relevant data when litigation or investigation is reasonably anticipated.',
  },
  {
    term: 'Metadata',
    category: 'Technical',
    definition: 'Data about a file—such as creation/modified dates, author, file type, origin/path, and size—that provides context and helps prove provenance.',
  },
  {
    term: 'Order of Volatility',
    category: 'Preservation',
    definition: 'Collecting the most fragile data first (e.g., memory and live logs before storage) because some data disappears faster than others.',
  },
  {
    term: 'Preservation Duty',
    category: 'Legal',
    definition: 'The obligation to take reasonable steps to keep relevant evidence once litigation or an investigation is reasonably anticipated.',
  },
  {
    term: 'Primary Evidence',
    category: 'Legal',
    definition: 'The original record itself; under BSA Section 57, multiple files, video copies, and automated storage can also qualify as primary evidence.',
  },
  {
    term: 'Schedule Certificate (BSA Section 63(4))',
    category: 'Indian Law',
    definition: 'The prescribed form filed each time a computer output is offered in evidence: Part A by the party/device in charge, Part B by an expert, recording the hash value.',
  },
  {
    term: 'Secondary Evidence',
    category: 'Legal',
    definition: 'A copy or output offered instead of the original; for electronic records it must satisfy BSA Section 63, including the Schedule certificate.',
  },
  {
    term: 'Secure Storage',
    category: 'Preservation',
    definition: 'Keeping originals and images in access-controlled, tamper-evident, or encrypted locations with access logs and backups.',
  },
  {
    term: 'Spoliation',
    category: 'Legal',
    definition: 'Loss, destruction, or alteration of evidence after a duty to preserve arises, which can lead to sanctions or adverse-inference instructions.',
  },
  {
    term: 'Tamper-Evident Seal',
    category: 'Evidence',
    definition: 'A numbered seal or container that visibly shows if evidence storage was opened or interfered with; recorded in the custody log.',
  },
  {
    term: 'Timestamp',
    category: 'Technical',
    definition: 'The recorded date and time of an event or file property, ideally with a stated time zone or synchronized to a standard time source such as NIC/NPL.',
  },
  {
    term: 'Volatile Data',
    category: 'Preservation',
    definition: 'Data that is easily lost when power is removed or systems rotate/overwrite it, such as RAM, network connections, and short-retention logs.',
  },
  {
    term: 'Write Blocker',
    category: 'Acquisition',
    definition: 'Hardware or software that allows reading a storage device while preventing any writes, protecting the original evidence from modification.',
  },
]
