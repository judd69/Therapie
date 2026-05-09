export const practice = {
  name: 'Therapie',
  tagline: 'Counselling, Emotional Support, and Psychiatric Wellness',
  foundingNote: 'A discreet UK-based online practice serving clients globally.',
};

export const booking = {
  intakeEndpoint: process.env.NEXT_PUBLIC_INTAKE_ENDPOINT ?? '',
  fallbackEmail: 'hello@therapie.example',
  privacyStatement:
    'Requests should be transmitted only over encrypted transport and stored behind access controls.',
};

export const founders = [
  {
    name: 'Clinical Lead',
    role: 'Clinical Lead',
    summary:
      'Leads assessment, treatment planning, and psychiatric oversight. Replace this block with the co-founder’s verified professional details before launch.',
    qualifications: [
      'Verified medical degree and institution',
      'Verified psychiatric training and registration number',
      'Current licence status and governing body',
      'Relevant tele-psychiatry experience',
    ],
    expertise: ['Mood disorders', 'Anxiety', 'Medication reviews', 'Clinical risk screening'],
  },
  {
    name: 'Operations & Client Care',
    role: 'Practice Co-Founder',
    summary:
      'Manages onboarding, scheduling, secure client communications, and practice operations.',
    qualifications: ['Client operations', 'Confidential intake management', 'Practice coordination'],
    expertise: ['Scheduling', 'Consent flow', 'Client support', 'Records handling'],
  },
];

export const services = [
  {
    title: 'Talk Therapy',
    copy: 'Supportive sessions for stress, adjustment, low mood, anxiety, and life transitions.',
  },
  {
    title: 'Psychiatric Wellness Consultations',
    copy: 'Focused reviews for symptoms, diagnosis discussions, and treatment planning where appropriate.',
  },
  {
    title: 'Tele-psychiatry',
    copy: 'Online follow-ups and consults for clients who are clinically suitable for remote care.',
  },
  {
    title: 'Wellness Coaching',
    copy: 'Structured support around sleep, habits, routines, and emotional regulation strategies.',
  },
  {
    title: 'Pre-session Screening',
    copy: 'A manual review to confirm fit, safety, and practical suitability before booking.',
  },
  {
    title: 'Not Offered',
    copy: 'No emergency crisis response, inpatient care, or acute psychiatric intervention.',
  },
];

export const crisisHotlines = [
  { region: 'UK & Ireland', number: '999 / 111', note: 'Emergency services or NHS urgent support.' },
  { region: 'United States & Canada', number: '988', note: 'Suicide & Crisis Lifeline.' },
  { region: 'India', number: '14416', note: 'Tele-MANAS mental health helpline.' },
  { region: 'International', number: 'Local emergency services', note: 'Use your local crisis hotline or emergency number.' },
];

export const legalSections = {
  privacy: [
    'We collect only the minimum information required to assess fit, schedule sessions, and communicate securely.',
    'Client data should be stored and processed through encrypted services and access-controlled systems.',
    'Confidentiality is important, but it is not absolute: legal obligations, safeguarding concerns, or imminent risk may require disclosure.',
  ],
  terms: [
    'Sessions are by appointment only and are subject to the practice’s cancellation policy.',
    'Fees, refunds, and rescheduling rules should be stated clearly before a session is confirmed.',
    'The practice may decline or discontinue service if online care is not clinically appropriate.',
  ],
  crisis: [
    'This service is not for emergency mental-health crises.',
    'If you are suicidal, psychotic, or in immediate danger, contact local emergency services or a crisis hotline immediately.',
    'Do not rely on email, forms, or booking requests for urgent support.',
  ],
};