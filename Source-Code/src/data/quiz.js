export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'What does a cryptographic hash (such as SHA-256) primarily verify?',
    options: [
      'That a file has not changed since the hash was recorded',
      'That the computer is free of malware',
      'That all files have been compressed',
      'Who currently owns the hard drive',
    ],
    answerIndex: 0,
    explanation: 'Matching hashes prove the copy is identical to the original, establishing data integrity.',
  },
  {
    id: 'q2',
    question: 'What is the purpose of a chain of custody record?',
    options: [
      'To encrypt evidence with a password',
      'To document who handled evidence, when, and why',
      'To delete unused temporary files',
      'To convert files into PDF format',
    ],
    answerIndex: 1,
    explanation: 'Chain of custody establishes accountability and prevents gaps in how evidence was handled.',
  },
  {
    id: 'q3',
    question: 'When must a legal hold normally be issued?',
    options: [
      'Only after a court delivers a final judgment',
      'When litigation is reasonably anticipated',
      'Only when an employee resigns',
      'Once per calendar year by policy',
    ],
    answerIndex: 1,
    explanation: 'A duty to preserve arises when litigation is reasonably anticipated, requiring routine deletion to stop.',
  },
  {
    id: 'q4',
    question: 'Why are write blockers used during forensic imaging?',
    options: [
      'To block network access to the internet',
      'To prevent accidental writes that modify original evidence',
      'To hide files from unauthorized users',
      'To increase the speed of SSDs',
    ],
    answerIndex: 1,
    explanation: 'Write blockers ensure the original storage media is not altered during acquisition.',
  },
  {
    id: 'q5',
    question: 'What is spoliation in the context of digital evidence?',
    options: [
      'Creating an exact copy of a hard drive',
      'Hashing a forensic image twice',
      'Loss, destruction, or alteration of evidence after a duty to preserve arises',
      'Storing evidence in a secure locker',
    ],
    answerIndex: 2,
    explanation: 'Spoliation can lead to court sanctions or adverse-inference instructions under rules such as FRCP 37(e).',
  },
]
