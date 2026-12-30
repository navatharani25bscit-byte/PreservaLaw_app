export const VERIFIED_ON = '30 December 2026'

export const LEGAL_FRAMEWORK = [
  {
    act: 'Bharatiya Sakshya Adhiniyam, 2023 (Act 47 of 2023)',
    role: 'Evidence law',
    replaces: 'Indian Evidence Act, 1872',
    detail: 'Defines what counts as evidence and how electronic and digital records are proved in court (Sections 2, 57, 61–63 and the Schedule).',
  },
  {
    act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)',
    role: 'Investigation procedure',
    replaces: 'Code of Criminal Procedure, 1973',
    detail: 'Sets procedure for production, search, seizure, audio-video recording of searches, and use of forensic experts (Sections 94, 105, 173, 176(3)).',
  },
  {
    act: 'Bharatiya Nyaya Sanhita, 2023 (Act 45 of 2023)',
    role: 'Substantive offences',
    replaces: 'Indian Penal Code, 1860',
    detail: 'Defines offences commonly proved with digital evidence such as cheating, personation, forgery of electronic records, and organised crime.',
  },
]

export const BSA_PROVISIONS = [
  {
    section: 'Section 2(1)(d) & 2(1)(e)',
    title: 'Electronic records are documents and evidence',
    detail: 'A "document" includes an electronic record, and "evidence" includes electronic records. Digital material is not excluded simply for being digital.',
  },
  {
    section: 'Section 57',
    title: 'Primary evidence can exist in multiple digital files',
    detail: 'Explanations 4–7 treat simultaneous or sequential files, copies of video recordings, records produced from proper custody, and automated storage (including temporary files) as primary evidence.',
  },
  {
    section: 'Section 61',
    title: 'Equal legal effect, subject to proof rules',
    detail: 'An electronic or digital record cannot be denied admissibility only because it is electronic, and has the same legal effect, validity and enforceability as other documents, subject to Section 63.',
  },
  {
    section: 'Section 62',
    title: 'Proof route for electronic record contents',
    detail: 'The contents of electronic records may be proved in accordance with Section 63 (the successor to Indian Evidence Act Sections 65A and 65B).',
  },
  {
    section: 'Section 63(1)–(3)',
    title: 'Conditions for admitting computer output',
    detail: 'A printout or copy is treated as a document and admitted without producing the original if the device was used regularly, information was regularly fed in, the device operated properly, and the output reproduces that information.',
  },
  {
    section: 'Section 63(4) & Schedule',
    title: 'Certificate with hash value (Part A & Part B)',
    detail: 'Each time a computer output is offered in evidence, a certificate in the Schedule form is required: Part A signed by the party or person in charge of the device, Part B by an expert, recording the device, process and hash value.',
  },
]

export const RELATED_LAWS = [
  {
    source: 'Information Technology Act, 2000',
    detail: 'Section 2(1)(t) defines "electronic record"; Section 3 provides digital signature authentication using a hash function; Section 4 gives legal recognition to electronic records; Section 7 covers retention of electronic records; Sections 43A, 66, 66C and 66D address security practices and computer-related offences.',
  },
  {
    source: 'Bharatiya Nagarik Suraksha Sanhita, 2023',
    detail: 'Section 94 covers court/police orders to produce documents or things including electronic devices; Section 105 requires audio-video recording of search and seizure sent to the Magistrate; Section 173 permits e-FIRs; Section 176(3) provides for a forensic expert at the scene for offences punishable with seven years or more from the State’s notified date.',
  },
  {
    source: 'Digital Personal Data Protection Act, 2023 (Act 22 of 2023)',
    detail: 'Section 6 governs consent; Section 8(5) requires reasonable security safeguards to prevent personal data breach; Section 8(7) allows retention where necessary for compliance with any law, which matters when evidence duty overlaps with erasure duties.',
  },
  {
    source: 'CERT-In Directions, 28 April 2022 (No. 20(3)/2022-CERT-In)',
    detail: 'Issued under Section 70B(6) of the IT Act: ICT system clocks synchronised to NIC/NPL NTP servers or traceable sources, ICT logs retained securely for a rolling 180 days within Indian jurisdiction, and specified cyber incidents reported within six hours.',
  },
]

export const LANDMARK_JUDGMENTS = [
  {
    case: 'Anvar P.V. v. P.K. Basheer',
    citation: '(2014) 10 SCC 473',
    principle: 'Sections 65A and 65B of the Indian Evidence Act formed a complete code; a written certificate under Section 65B(4) was mandatory for secondary electronic evidence, and oral evidence or general secondary-evidence provisions could not substitute for it.',
  },
  {
    case: 'Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal',
    citation: '(2020) 7 SCC 1',
    principle: 'Reaffirmed Anvar P.V. and overruled Shafhi Mohammad: the certificate is a condition precedent for secondary electronic evidence, but is unnecessary when the original device is produced in court as primary evidence; the certificate may be furnished later with leave of the court.',
  },
  {
    case: 'Pune Bar Association v. Union of India',
    citation: 'W.P.(C) No. 599/2026, 22 May 2026',
    principle: 'Upheld Section 63(4) BSA as valid, described a hash value as "synonymous with an electronic fingerprint", and left open whether Part B must be signed only by an Examiner of Electronic Evidence notified under Section 79A of the IT Act.',
  },
]

export const LEGACY_REFERENCE = {
  title: 'Old law for pre-1 July 2024 proceedings',
  text: 'The Indian Evidence Act, 1872 Sections 65A and 65B governed electronic records until 1 July 2024, when the Bharatiya Sakshya Adhiniyam, 2023 came into force. Section 62 corresponds to 65A and Section 63 replaces 65B; events and proceedings before that date remain governed by the earlier Act.',
}

export const PRACTICAL_TAKEAWAYS = [
  'Capture and record hash values at the earliest point (collection/seizure), then re-verify at each transfer — the BSA Schedule certificate requires a hash.',
  'Preserve the original device or source file; a printout or screenshot is secondary evidence and needs the Section 63 certificate.',
  'Keep a contemporaneous chain-of-custody log naming every handler, date/time, storage location, and tool used.',
  'Maintain synchronized system clocks and required logs so the timeline behind a hash can be demonstrated in court.',
]

export const VERIFIED_SOURCES = [
  'India Code — authoritative texts of the Bharatiya Sakshya Adhiniyam, 2023; Bharatiya Nagarik Suraksha Sanhita, 2023; Bharatiya Nyaya Sanhita, 2023; Information Technology Act, 2000; Digital Personal Data Protection Act, 2023.',
  'Gazette of India, Extraordinary — enactment 25 December 2023 and commencement notifications S.O. 848(E), 849(E), 850(E) dated 23 February 2024 (in force 1 July 2024).',
  'Supreme Court of India — Anvar P.V. (2014), Arjun Panditrao Khotkar (2020), and Pune Bar Association order of 22 May 2026.',
  'CERT-In, MeitY — Directions No. 20(3)/2022-CERT-In dated 28 April 2022 under Section 70B(6) of the IT Act, 2000.',
]
