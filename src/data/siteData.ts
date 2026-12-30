export type CollegeSlug =
  | 'physiotherapy'
  | 'allied-health'
  | 'nursing'
  | 'occupational-therapy'

export interface CourseItem {
  code: string
  name: string
  level: 'UG' | 'PG' | 'Diploma'
  collegeSlug: CollegeSlug
  collegeShort: string
  duration: string
  eligibility: string
  seats: string
  applicationFee: string
  tokenFee: string
  tuitionFee: string
  neetRequired: boolean
  coreSubjects: string
  careerScope: string
  specializations?: string
  overview: string
}

export interface CollegeItem {
  slug: CollegeSlug
  shortTitle: string
  name: string
  tagline: string
  accentHex: string
  accentName: string
  affiliation: string
  affiliationNote?: string
  intake: string
  phones: { display: string; tel: string }[]
  email: string
  emailNote?: string
  bannerDescription: string
  overview: string
  whatYouLearn: string
  careers: string
  facilities: string[]
  courseCodes: string[]
  faqs: { q: string; a: string }[]
}

export const SITE = {
  brandName: 'SMH Group of Institutions',
  shortBrand: 'SMH Colleges',
  trustName: 'Sugnana Education Trust',
  portalName: 'SMH Admissions',
  domain: 'smhcollege.edu.in [proposed]',
  address:
    'No. 15, Thopanna Building, Kadahagrahara Main Road, Urvi Venture, Bidarahalli, Bengaluru 560049',
  alternateAddress:
    'No. 15, Donnappa Building, Vaddarapalya Bus Stop, Horamavu Agara Road, Bengaluru – 560043',
  shortAddress: 'Bidarahalli / Horamavu Agara, Bengaluru',
  primaryPhone: '+91 63600 83983',
  primaryPhoneTel: '+916360083983',
  secondaryPhone: '+91 98862 77745',
  secondaryPhoneTel: '+919886277745',
  nursingPhone: '+91 97400 92032',
  nursingPhoneTel: '+919740092032',
  phoneDisplay: '+91 63600 83983 / +91 98862 77745',
  phoneHref: 'tel:+916360083983',
  emailDisplay: 'smhcollege18@gmail.com',
  emailHref: 'mailto:smhcollege18@gmail.com',
  whatsappHref: 'https://wa.me/916360083983?text=Hello%20SMH%20Group%20of%20Institutions%2C%20I%20would%20like%20admission%20details.',
  officeHours: 'Mon – Sat, 9:30 AM – 5:30 PM [confirm]',
  sessionLabel: '2027–28',
  announcement: 'Admission enquiries for 2027–28 are welcome · Call +91 63600 83983 / +91 98862 77745',
  partnerHospitals: '[add partner hospitals]',
  antiRaggingContact: '+91 63600 83983 · smhcollege18@gmail.com',
} as const

export const MESSAGES = {
  otpSent: 'We sent a code to your mobile number',
  wrongOtp: "That code doesn't match. Try again or resend it",
  draftSaved: 'Your progress is saved',
  submitted: (id: string) => `Application received. Your number is ${id}`,
  paymentSuccess: 'Payment received. Download your receipt',
  paymentFailed:
    "Payment didn't go through. If money was debited, check the status before paying again",
  documentReturned: (reason: string) => `Please upload this document again: ${reason}`,
  admitted: 'Congratulations. Your admission is confirmed',
  offline: 'You seem to be offline. Check your connection and try again',
  notFound: "We couldn't find that page. Go to Home",
  enquiryThanks: 'Thank you. Our admissions team will contact you.',
  forgotNeutral:
    'If an account matches those details, we have sent a verification code to continue.',
} as const

export const PORTAL_INSTRUCTIONS = [
  'Use your own mobile number and email.',
  'Enter your name as on your 10th marks card.',
  'Keep scanned documents ready: PDF or JPG, up to [2] MB each.',
  'Never share your OTP or password.',
  `Help: ${SITE.primaryPhone} · ${SITE.secondaryPhone} · ${SITE.emailDisplay}`,
]

export const COLLEGES: CollegeItem[] = [
  {
    slug: 'physiotherapy',
    shortTitle: 'Physiotherapy',
    name: 'S.M.H. College of Physiotherapy',
    tagline: 'Restore movement. Return to life.',
    accentHex: '#2D6A9F',
    accentName: 'Physiotherapy Blue',
    affiliation: 'Affiliated with Rajiv Gandhi University of Health Sciences (RGUHS)',
    affiliationNote:
      'Public records list the primary campus at Horamavu Agara Road, Hennur Bande – 560043; confirm whether classes run at Bidarahalli / Kadagrahara when calling.',
    intake: '40 seats / year (BPT)',
    phones: [
      { display: '+91 63600 83983', tel: '+916360083983' },
      { display: '+91 98862 77745', tel: '+919886277745' },
    ],
    email: 'smhcollege18@gmail.com',
    bannerDescription:
      'Hands-on movement science, therapeutic exercise and rehabilitation care under Sugnana Education Trust.',
    overview:
      'Physiotherapy helps people restore movement, reduce pain and return to daily life.',
    whatYouLearn:
      'Human Anatomy, Physiology, Biomechanics & Kinesiology, Electrotherapy, Exercise Therapy, Orthopaedics, Neurology and Cardiopulmonary Physiotherapy.',
    careers:
      'Clinical Physiotherapist in hospitals, sports rehabilitation clinics, ortho/neuro rehab centres, community health, teaching, research or independent practice.',
    facilities: [
      'Exercise therapy and biomechanics practice hall',
      'Electrotherapy and modalities skill laboratory',
      'Anatomy and physiology demonstration space',
      'Supervised clinical postings at [partner hospital names]',
    ],
    courseCodes: ['BPT', 'MPT'],
    faqs: [
      {
        q: 'What is the university affiliation and seat intake for BPT?',
        a: 'S.M.H. College of Physiotherapy is affiliated with Rajiv Gandhi University of Health Sciences (RGUHS) with an annual sanctioned intake of 40 seats for BPT. Admission is via KCET (KEA counselling) or Management Quota.',
      },
      {
        q: 'What is the duration and eligibility for BPT?',
        a: '4.5 years (4 years academic coursework + 6 months compulsory clinical internship). Requires 10+2 / 2nd PUC with PCB and English, minimum 40%–45% aggregate in PCB (35%–40% for reserved categories in Karnataka). Check the official 2027–28 notice for NEET UG updates.',
      },
      {
        q: 'What MPT specialisations are offered?',
        a: 'Common specialisations include Musculoskeletal & Sports, Neurological & Psychosomatic Disorders, Cardiopulmonary Sciences, and Pediatrics. Confirm current batch availability with admissions.',
      },
    ],
  },
  {
    slug: 'allied-health',
    shortTitle: 'Allied Health',
    name: 'Harshika Institute of Allied Health Sciences',
    tagline: 'Precision diagnostics. Critical theatre care.',
    accentHex: '#6B4C7A',
    accentName: 'Allied Health Plum',
    affiliation: 'Under Sugnana Education Trust campus network',
    affiliationNote:
      'Verify active RGUHS affiliation directly with the administration desk (+91 63600 83983 / +91 98862 77745) before enrolment.',
    intake: 'Confirm current seat intake',
    phones: [
      { display: '+91 63600 83983', tel: '+916360083983' },
      { display: '+91 98862 77745', tel: '+919886277745' },
    ],
    email: 'smhcollege18@gmail.com',
    emailNote: 'Shared administration contact line for the campus/trust network.',
    bannerDescription:
      'Training the laboratory and operation theatre specialists who support accurate diagnosis and safe surgery.',
    overview:
      'Allied health professionals run the tests and support the procedures that doctors depend on.',
    whatYouLearn:
      'BMLS / BMLT covers Clinical Biochemistry, Microbiology, Hematology, Histopathology, Blood Banking and Immunology. BAOTT covers Principles of Anesthesia, Surgical Procedures & Equipment, Sterilization & Infection Control, ICU Management and Patient Monitoring.',
    careers:
      'Medical Lab Technologist in diagnostic chains, hospital pathology labs, blood banks and research labs; Anaesthesia, OT and Critical Care/ICU Technologist in multi-specialty hospitals.',
    facilities: [
      'Medical laboratory science practice station',
      'Anaesthesia and operation theatre simulation unit',
      'Microbiology and pathology study benches',
      'Supervised clinical postings at [partner hospital names]',
    ],
    courseCodes: ['BMLS', 'BAOTT'],
    faqs: [
      {
        q: 'Is lateral entry available for B.Sc. Medical Laboratory Science (BMLS / BMLT)?',
        a: 'Yes — lateral entry into the 2nd year is typically available for DMLT diploma holders. Confirm eligibility and current affiliation directly with admissions at +91 63600 83983.',
      },
      {
        q: 'What is the duration of BMLS and BAOTT?',
        a: 'Both programmes span 4 years (3 years of academic coursework + 1 year of internship).',
      },
    ],
  },
  {
    slug: 'nursing',
    shortTitle: 'Nursing',
    name: 'Harshika School of Nursing',
    tagline: 'Steady hands. Compassionate bedside care.',
    accentHex: '#A8506A',
    accentName: 'Nursing Rose',
    affiliation: 'Listed under Karnataka State Nursing Council (KSNC) & KSDNEB',
    intake: '60 seats / year (GNM)',
    phones: [
      { display: '+91 98862 77745', tel: '+919886277745' },
      { display: '+91 97400 92032', tel: '+919740092032' },
    ],
    email: 'smhcollege18@gmail.com',
    emailNote: 'Shared Horamavu Agara / campus administration email line.',
    bannerDescription:
      'Grounded nursing education focused on patient safety, clinical judgement, communication and ethical bedside care.',
    overview: 'Nurses are with patients at every stage of care.',
    whatYouLearn:
      'Fundamentals of Nursing, Anatomy & Physiology, Medical-Surgical Nursing, Community Health Nursing, Pediatric Nursing, Mental Health, and Midwifery & Gynecology.',
    careers:
      'Registered Nurse and Midwife (RNRM) in government and private hospitals, nursing homes, clinics and community health centres (eligible for Post Basic B.Sc. Nursing later).',
    facilities: [
      'Nursing foundations and bedside simulation lab',
      'Community health and maternal care teaching kit',
      'Library with nursing textbooks and journals',
      'Supervised clinical postings at [partner hospital names]',
    ],
    courseCodes: ['GNM'],
    faqs: [
      {
        q: 'What is the recognition and intake for Harshika School of Nursing?',
        a: 'Listed under the Karnataka State Nursing Council (KSNC) and KSDNEB with an intake of 60 seats for GNM.',
      },
      {
        q: 'Can Arts or Commerce students apply for GNM?',
        a: 'Yes. 10+2 / 2nd PUC in any stream (Science preferred; Arts/Commerce also eligible under INC norms) with at least 40% aggregate marks and English. Minimum age is 17 years.',
      },
    ],
  },
  {
    slug: 'occupational-therapy',
    shortTitle: 'Occupational Th.',
    name: 'Harshman Institute of Occupational Therapy',
    tagline: 'Enabling everyday independence.',
    accentHex: '#4C7A45',
    accentName: 'Occupational Therapy Green',
    affiliation: 'Under Sugnana Education Trust campus network',
    affiliationNote:
      'Confirm active RGUHS and All India Occupational Therapists’ Association (AIOTA) recognition with admissions before enrolling.',
    intake: 'Confirm current seat intake',
    phones: [
      { display: '+91 63600 83983', tel: '+916360083983' },
      { display: '+91 98862 77745', tel: '+919886277745' },
    ],
    email: 'smhcollege18@gmail.com',
    emailNote: 'Common administration desk for all four institutions.',
    bannerDescription:
      'Helping people build skills, adapt environments and regain independence at home, school and work.',
    overview:
      'Occupational therapy helps people manage everyday activities at home, school and work.',
    whatYouLearn:
      'Human Anatomy & Physiology, Psychology, Ergonomics, Kinesiology, and Occupational Therapy in Neurology, Pediatrics, Orthopedics and Psychiatric Rehabilitation.',
    careers:
      'Occupational Therapist in rehabilitation centres, pediatric/special schools, mental health facilities, hospitals and corporate ergonomics.',
    facilities: [
      'Activity analysis and daily living skills studio',
      'Paediatric and sensory integration practice corner',
      'Assistive device and splinting demonstration area',
      'Supervised clinical postings at [partner hospital names]',
    ],
    courseCodes: ['BOT'],
    faqs: [
      {
        q: 'What is the duration and eligibility for BOT?',
        a: '4.5 years (4 years of academic study + 6 months of clinical internship). Requires 10+2 / 2nd PUC with PCB and English, generally 45% aggregate (40% for reserved categories). Check the official notice for NEET UG updates.',
      },
      {
        q: 'How do I verify affiliation and admissions for Harshman Institute?',
        a: 'Call the common administration desk at +91 63600 83983 or +91 98862 77745 to verify active RGUHS and AIOTA recognition and current session seat intake.',
      },
    ],
  },
]

export const COURSES: CourseItem[] = [
  {
    code: 'BPT',
    name: 'Bachelor of Physiotherapy (BPT)',
    level: 'UG',
    collegeSlug: 'physiotherapy',
    collegeShort: 'Physiotherapy',
    duration: '4.5 years (4 yrs academic + 6 mos internship)',
    eligibility:
      '10+2 / 2nd PUC with PCB & English; min. 40%–45% in PCB (35%–40% reserved in Karnataka). KCET (KEA) or Management Quota.',
    seats: '40 seats / year',
    applicationFee: '[amount]',
    tokenFee: '[amount]',
    tuitionFee: 'Confirm with office',
    neetRequired: true,
    coreSubjects:
      'Human Anatomy, Physiology, Biomechanics & Kinesiology, Electrotherapy, Exercise Therapy, Orthopaedics, Neurology, Cardiopulmonary Physiotherapy',
    careerScope:
      'Clinical Physiotherapist in hospitals, sports rehabilitation clinics, ortho/neuro rehab centres, or independent practice.',
    overview:
      'Undergraduate RGUHS-affiliated training in movement assessment, therapeutic exercise, electrotherapy and rehabilitation across clinical specialties.',
  },
  {
    code: 'MPT',
    name: 'Master of Physiotherapy (MPT)',
    level: 'PG',
    collegeSlug: 'physiotherapy',
    collegeShort: 'Physiotherapy',
    duration: '2 years (full-time PG degree)',
    eligibility: 'Completed BPT degree (including internship) from an RGUHS-recognised university.',
    seats: 'Confirm availability',
    applicationFee: '[amount]',
    tokenFee: '[amount]',
    tuitionFee: 'Confirm with office',
    neetRequired: false,
    coreSubjects:
      'Advanced Clinical Reasoning, Research Methodology, Biomechanics & Specialisation Electives',
    specializations:
      'Musculoskeletal & Sports, Neurological & Psychosomatic Disorders, Cardiopulmonary Sciences, Pediatrics',
    careerScope:
      'Specialist Physiotherapist, clinical consultant, academic faculty, sports team specialist and researcher.',
    overview:
      'Postgraduate specialisation strengthening advanced clinical practice, teaching and research across physiotherapy domains.',
  },
  {
    code: 'BMLS',
    name: 'B.Sc. in Medical Laboratory Sciences / Technology (BMLS / BMLT)',
    level: 'UG',
    collegeSlug: 'allied-health',
    collegeShort: 'Allied Health',
    duration: '4 years (3 yrs academic + 1 yr internship)',
    eligibility:
      '10+2 / 2nd PUC with PCB & English (min. 45% in PCB). Lateral entry into 2nd year for DMLT holders.',
    seats: 'Confirm intake',
    applicationFee: '[amount]',
    tokenFee: '[amount]',
    tuitionFee: 'Confirm with office',
    neetRequired: false,
    coreSubjects:
      'Clinical Biochemistry, Microbiology, Hematology, Histopathology, Blood Banking, Immunology',
    careerScope:
      'Medical Lab Technologist in diagnostic chains, hospital pathology labs, blood banks and research laboratories.',
    overview:
      'Prepares skilled laboratory professionals in biochemistry, microbiology, pathology, blood banking and diagnostic quality control.',
  },
  {
    code: 'BAOTT',
    name: 'B.Sc. in Anaesthesia & Operation Theatre Technology (BAOTT)',
    level: 'UG',
    collegeSlug: 'allied-health',
    collegeShort: 'Allied Health',
    duration: '4 years (3 yrs academic + 1 yr internship)',
    eligibility: '10+2 / 2nd PUC with PCB & English (min. 45% aggregate).',
    seats: 'Confirm intake',
    applicationFee: '[amount]',
    tokenFee: '[amount]',
    tuitionFee: 'Confirm with office',
    neetRequired: false,
    coreSubjects:
      'Principles of Anesthesia, Surgical Procedures & Equipment, Sterilization & Infection Control, ICU Management, Patient Monitoring',
    careerScope:
      'Anaesthesia Technologist, Operation Theatre (OT) Technologist and Critical Care / ICU Technician in multi-specialty hospitals.',
    overview:
      'Hands-on training in anaesthesia equipment, surgical theatre preparation, sterilisation protocols, ICU care and patient monitoring.',
  },
  {
    code: 'GNM',
    name: 'General Nursing and Midwifery (GNM)',
    level: 'Diploma',
    collegeSlug: 'nursing',
    collegeShort: 'Nursing',
    duration: '3 years (diploma with clinical rotations)',
    eligibility:
      '10+2 / 2nd PUC in any stream (Science preferred; Arts/Commerce eligible under INC norms) with min. 40% aggregate & English. Min. age 17 years.',
    seats: '60 seats / year',
    applicationFee: '[amount]',
    tokenFee: '[amount]',
    tuitionFee: 'Confirm with office',
    neetRequired: false,
    coreSubjects:
      'Fundamentals of Nursing, Anatomy & Physiology, Medical-Surgical Nursing, Community Health, Pediatric Nursing, Mental Health, Midwifery & Gynecology',
    careerScope:
      'Registered Nurse and Midwife (RNRM) in government/private hospitals, nursing homes, clinics and community health centres (eligible for Post Basic B.Sc. Nursing).',
    overview:
      'KSNC & KSDNEB-listed nursing diploma building bedside clinical judgement across medical-surgical, community, child, mental health and midwifery care.',
  },
  {
    code: 'BOT',
    name: 'Bachelor of Occupational Therapy (BOT)',
    level: 'UG',
    collegeSlug: 'occupational-therapy',
    collegeShort: 'Occupational Th.',
    duration: '4.5 years (4 yrs academic + 6 mos internship)',
    eligibility:
      '10+2 / 2nd PUC with PCB & English; generally 45% aggregate (40% reserved categories).',
    seats: 'Confirm intake',
    applicationFee: '[amount]',
    tokenFee: '[amount]',
    tuitionFee: 'Confirm with office',
    neetRequired: true,
    coreSubjects:
      'Human Anatomy & Physiology, Psychology, Ergonomics, Kinesiology, OT in Neurology, Pediatrics, Orthopedics, Psychiatric Rehabilitation',
    careerScope:
      'Occupational Therapist in rehabilitation centres, pediatric/special schools, mental health facilities and corporate ergonomics.',
    overview:
      'Equips graduates to help patients regain independence in daily living, school and work through therapeutic activity and ergonomic adaptation.',
  },
]

export const HOME_WHY_US = [
  'Learning that connects classroom theory with practical skills',
  'Supervised clinical training [add partner hospitals]',
  'Personal mentoring from experienced faculty under Sugnana Education Trust',
  'A focus on ethics, communication and patient safety',
]

export const HOME_HIGHLIGHTS = [
  {
    title: 'Skill labs',
    subtitle: 'Practise first',
    description: 'Build confidence with guided techniques and equipment before working with patients.',
  },
  {
    title: 'Clinical training',
    subtitle: 'Real-world postings',
    description: 'Structured, supervised postings that turn classroom concepts into bedside care.',
  },
  {
    title: 'Mentoring',
    subtitle: 'Faculty support',
    description: 'Regular guidance to support academic progress, ethics and steady clinical growth.',
  },
]

export const ADMISSION_STEPS = [
  {
    number: 1,
    title: 'Register',
    short: 'Account & consent',
    detail: 'Register with your mobile number and email.',
  },
  {
    number: 2,
    title: 'Apply',
    short: 'Details & course',
    detail: 'Fill in the application and choose your college and course.',
  },
  {
    number: 3,
    title: 'Pay fee',
    short: 'Application fee',
    detail: 'Pay the application fee of [amount].',
  },
  {
    number: 4,
    title: 'Verify',
    short: 'Docs & token fee',
    detail: 'Upload documents and, after verification, pay the token fee.',
  },
  {
    number: 5,
    title: 'Admission',
    short: 'Confirmation letter',
    detail: 'Receive your admission confirmation.',
  },
]

export const DOCUMENTS_LIST = [
  { id: 'marks-10', label: 'SSLC / 10th marks card', required: true },
  { id: 'marks-12', label: 'PUC / 12th marks card (or degree certificates for MPT)', required: true },
  { id: 'transfer', label: 'Transfer and migration certificates', required: true },
  { id: 'entrance', label: 'KCET / entrance scorecard, where required', required: false },
  { id: 'photo-id', label: 'Photo ID and passport-size photographs', required: true },
  { id: 'category', label: 'Caste, income or domicile certificate, if claiming a benefit', required: false },
  { id: 'medical', label: 'Medical fitness certificate', required: true },
]

export const IMPORTANT_DATES_FEES = [
  { item: 'Applications open / close', detail: '[confirm dates]' },
  { item: 'BPT intake & quota', detail: '40 seats / year · KCET (KEA counselling) or Management Quota' },
  { item: 'GNM Nursing intake', detail: '60 seats / year (KSNC / KSDNEB listed)' },
  { item: 'Application fee / token fee', detail: '[amounts by course]' },
  { item: 'Tuition and other fees', detail: 'Contact +91 63600 83983 / +91 98862 77745' },
]

export const CAMPUS_FACILITIES = [
  {
    title: 'Skill laboratories',
    text: 'Practise techniques before working with patients.',
    mediaKey: 'skill-lab' as const,
  },
  {
    title: 'Library',
    text: 'Textbooks, journals and study space.',
    mediaKey: 'library' as const,
  },
  {
    title: 'Clinical postings',
    text: 'Supervised training at [hospital names].',
    mediaKey: 'clinical' as const,
  },
  {
    title: 'Hostel and transport',
    text: 'Contact +91 63600 83983 for availability and routes.',
    mediaKey: 'campus' as const,
  },
  {
    title: 'Safety',
    text: `Ragging is banned. Report concerns to the anti-ragging committee at ${SITE.antiRaggingContact}.`,
    mediaKey: 'safety' as const,
  },
]

export const NEWS_ITEMS: {
  id: string
  type: 'News' | 'Events'
  collegeSlug: CollegeSlug | 'all'
  collegeLabel: string
  date: string
  title: string
  summary: string
}[] = [
  {
    id: 'admissions-2027',
    type: 'News',
    collegeSlug: 'all',
    collegeLabel: 'SMH Group',
    date: 'Session 2027–28',
    title: 'Admission enquiries open under Sugnana Education Trust',
    summary:
      'Prospective students for Physiotherapy (40 BPT seats), Allied Health Sciences, Nursing (60 GNM seats) and Occupational Therapy may apply online or call +91 63600 83983.',
  },
  {
    id: 'neet-notice',
    type: 'News',
    collegeSlug: 'physiotherapy',
    collegeLabel: 'Physiotherapy & OT',
    date: 'Important notice',
    title: 'Entrance test note for BPT and BOT applicants',
    summary:
      'Check the official 2027–28 notice for KCET / NEET UG eligibility updates before submitting your final application.',
  },
  {
    id: 'campus-visit',
    type: 'Events',
    collegeSlug: 'all',
    collegeLabel: 'SMH Group',
    date: 'By appointment',
    title: 'Campus orientation and admissions guidance desk',
    summary:
      'Call +91 63600 83983 or +91 98862 77745 to confirm whether classes operate out of the Bidarahalli or Horamavu Agara Road campus and schedule a visit.',
  },
]

export const FAQS = [
  {
    q: 'Can I apply online?',
    a: 'Yes. Register on the portal and track your application through all five steps.',
  },
  {
    q: 'How can I contact the admissions desk?',
    a: 'Call +91 63600 83983 or +91 98862 77745 (Nursing line also on +91 97400 92032), or email smhcollege18@gmail.com.',
  },
  {
    q: 'What are the sanctioned seat intakes?',
    a: 'S.M.H. College of Physiotherapy lists 40 seats/year for BPT (RGUHS affiliated), and Harshika School of Nursing lists 60 seats/year for GNM (KSNC/KSDNEB listed). Confirm Allied Health and OT intakes with the office.',
  },
  {
    q: 'Can I apply for more than one course?',
    a: 'Yes, with a separate application for each. [Confirm policy]',
  },
  {
    q: 'Do I need KCET or NEET?',
    a: 'BPT admits via KCET (KEA counselling) or Management Quota; check official 2027–28 notices for NEET UG requirements on BPT and BOT.',
  },
  {
    q: 'Is the application fee refundable?',
    a: '[State the approved refund policy]',
  },
]

export const HOME_STATS = [
  { value: 4, suffix: '', label: 'Health Science Institutions' },
  { value: 6, suffix: '', label: 'Career-Focused Programmes' },
  { value: 40, suffix: '', label: 'BPT Seats / Year (RGUHS)' },
  { value: 60, suffix: '', label: 'GNM Seats / Year (KSNC)' },
]

export interface EligibilityPath {
  id: string
  label: string
  subtitle: string
  courseCodes: string[]
}

export const ELIGIBILITY_PATHS: EligibilityPath[] = [
  {
    id: 'pcb',
    label: '10+2 / 2nd PUC (PCB)',
    subtitle: 'Physics, Chemistry & Biology with English',
    courseCodes: ['BPT', 'BOT', 'BMLS', 'BAOTT', 'GNM'],
  },
  {
    id: 'arts-commerce',
    label: '10+2 Arts / Commerce',
    subtitle: 'With English, min. 40% aggregate & age 17+',
    courseCodes: ['GNM'],
  },
  {
    id: 'dmlt',
    label: 'DMLT Diploma Holder',
    subtitle: 'Eligible for lateral entry into 2nd year',
    courseCodes: ['BMLS'],
  },
  {
    id: 'bpt-grad',
    label: 'BPT Graduate',
    subtitle: 'Completed degree & internship from RGUHS-recognised university',
    courseCodes: ['MPT'],
  },
]

export interface CampusSpotlightItem {
  id: string
  tab: string
  title: string
  summary: string
  mediaKey: 'skill-lab' | 'allied-lab' | 'nursing' | 'ot-studio' | 'library'
  accentHex: string
  points: string[]
  ctaTo: string
  ctaLabel: string
}

export const CAMPUS_SPOTLIGHTS: CampusSpotlightItem[] = [
  {
    id: 'physio',
    tab: 'Physiotherapy Lab',
    title: 'Movement science & rehabilitation hall',
    summary:
      'Hands-on training in anatomy, biomechanics, electrotherapy and therapeutic exercise under close faculty supervision.',
    mediaKey: 'skill-lab',
    accentHex: '#2D6A9F',
    points: [
      'Guided practice with anatomical spine and joint models',
      'Orthopaedic, neurological and cardiopulmonary rehab foundations',
      'Structured preparation for clinical hospital postings',
    ],
    ctaTo: '/colleges/physiotherapy',
    ctaLabel: 'Explore Physiotherapy',
  },
  {
    id: 'allied',
    tab: 'Diagnostics & OT',
    title: 'Medical laboratory & theatre sciences',
    summary:
      'Dedicated laboratory benches and surgical monitoring modules supporting accurate diagnosis and safe operation theatre care.',
    mediaKey: 'allied-lab',
    accentHex: '#6B4C7A',
    points: [
      'Microscopy, biochemistry, hematology & blood banking basics',
      'Anaesthesia equipment, sterilisation & ICU protocols',
      'Quality control habits aligned with hospital labs',
    ],
    ctaTo: '/colleges/allied-health',
    ctaLabel: 'Explore Allied Health',
  },
  {
    id: 'nursing',
    tab: 'Nursing Ward',
    title: 'Bedside clinical simulation & care',
    summary:
      'Practical foundations in patient safety, vitals monitoring, infection control and compassionate nursing communication.',
    mediaKey: 'nursing',
    accentHex: '#A8506A',
    points: [
      'Simulated bedside routines before real ward rotations',
      'Maternal, child, community and mental health nursing modules',
      'Prepares students for RNRM registration pathways',
    ],
    ctaTo: '/colleges/nursing',
    ctaLabel: 'Explore Nursing',
  },
  {
    id: 'ot',
    tab: 'OT Studio',
    title: 'Occupational therapy & rehab studio',
    summary:
      'Focused practice space for hand therapy, ergonomics, daily-living adaptation and paediatric developmental support.',
    mediaKey: 'ot-studio',
    accentHex: '#4C7A45',
    points: [
      'Fine-motor rehabilitation tools and adaptive devices',
      'Ergonomic assessment and workplace independence skills',
      'Activity analysis across paediatric and psychiatric care',
    ],
    ctaTo: '/colleges/occupational-therapy',
    ctaLabel: 'Explore Occupational Therapy',
  },
  {
    id: 'library',
    tab: 'Library & Study',
    title: 'Calm academic reading & research hall',
    summary:
      'A quiet sunlit space stocked with health science textbooks, reference journals and collaborative study tables.',
    mediaKey: 'library',
    accentHex: '#0F4C4A',
    points: [
      'Core reference collections across all four disciplines',
      'Quiet reading zones and group case-discussion tables',
      'Faculty-guided literature reading and exam preparation',
    ],
    ctaTo: '/campus-life',
    ctaLabel: 'View all facilities',
  },
]

export const CARE_PILLARS = [
  {
    title: 'Patient Safety First',
    text: 'Infection control, documentation discipline and ethical bedside conduct practised from day one.',
  },
  {
    title: 'Career-Ready Curriculum',
    text: 'Every programme blends university syllabus depth with real hospital, lab or rehabilitation exposure.',
  },
  {
    title: 'Guided Admissions Support',
    text: 'Clear five-step online portal plus direct phone & WhatsApp counselling for students and parents.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      '“Faculty take time to explain every practical procedure in the skill lab before we step into clinical postings.”',
    name: '[Sample Student Name]',
    role: 'BPT Programme · [Replace with approved quote]',
  },
  {
    quote:
      '“The small-group mentoring and regular doubt sessions helped me gain real confidence during ward rotations.”',
    name: '[Sample Student Name]',
    role: 'GNM Nursing · [Replace with approved quote]',
  },
  {
    quote:
      '“Parents always get clear answers from the admissions desk regarding documents, schedules and next steps.”',
    name: '[Sample Parent Name]',
    role: 'Parent · [Replace with approved quote]',
  },
]

export const STATES_CITIES: Record<string, string[]> = {
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi', 'Tumakuru', 'Other'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Hosur', 'Salem', 'Other'],
  Kerala: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kottayam', 'Other'],
  'Andhra Pradesh': ['Tirupati', 'Visakhapatnam', 'Vijayawada', 'Anantapur', 'Other'],
  Telangana: ['Hyderabad', 'Warangal', 'Karimnagar', 'Other'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Other'],
  'West Bengal': ['Kolkata', 'Siliguri', 'Other'],
  'Other State / UT': ['Other city'],
}

export const LEGAL_PAGES: Record<
  string,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Draft policy text — review and approve before launch.',
    sections: [
      {
        heading: 'Information we collect',
        body: 'When you enquire or register on the applicant portal, we collect your name, mobile number, email address, location, chosen college and course, academic details and uploaded documents strictly for admission processing under Sugnana Education Trust.',
      },
      {
        heading: 'Consent and communication',
        body: 'Accepting the Terms and Privacy policy is required to create an account. Updates via SMS, email, WhatsApp or RCS are optional, unticked by default and can be withdrawn at any time. Applicants under 18 require parent or guardian consent before processing.',
      },
      {
        heading: 'Security and document storage',
        body: 'Published deployments must use HTTPS, hashed passwords, OTP rate limits and private document storage accessible only to authorised staff. Contact smhcollege18@gmail.com for privacy queries.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    subtitle: 'Draft terms — review with legal counsel before launch.',
    sections: [
      {
        heading: 'Accuracy of information',
        body: 'Applicants must enter their name as it appears on the 10th marks card, use their own mobile number and email address, and upload genuine scanned documents.',
      },
      {
        heading: 'Course approvals and eligibility',
        body: 'Admissions are subject to university (RGUHS), state government and council (KSNC / KSDNEB / AIOTA) approvals in force for the session. Verify active affiliation orders with the administration desk.',
      },
      {
        heading: 'Account responsibility',
        body: 'Never share your OTP or password. SMH Group of Institutions reserves the right to pause or cancel applications with inaccurate or unverifiable information.',
      },
    ],
  },
  refunds: {
    title: 'Refund Policy',
    subtitle: '[State the approved refund policy before accepting payments.]',
    sections: [
      {
        heading: 'Application fee',
        body: '[State whether the application fee is refundable or non-refundable, along with applicable timelines.]',
      },
      {
        heading: 'Token fee and tuition fee',
        body: '[Add cancellation and refund schedule according to university and state regulatory rules.]',
      },
      {
        heading: 'Failed or duplicate payments',
        body: "If a payment didn't go through and money was debited, check your payment status in the portal before paying again. Verified duplicate debits will be reconciled and refunded by the gateway process. Contact smhcollege18@gmail.com or +91 63600 83983.",
      },
    ],
  },
  'anti-ragging': {
    title: 'Anti-Ragging Policy',
    subtitle: 'Ragging is strictly banned on campus and in affiliated hostels.',
    sections: [
      {
        heading: 'Zero-tolerance commitment',
        body: 'SMH Group of Institutions (Sugnana Education Trust) maintains a safe, respectful learning environment for every student. Ragging in any form — physical, verbal, written or digital — is strictly prohibited.',
      },
      {
        heading: 'How to report a concern',
        body: `Report any concern immediately to the Anti-Ragging Committee at ${SITE.antiRaggingContact} or reach the national anti-ragging helpline as notified by the regulator.`,
      },
    ],
  },
  grievance: {
    title: 'Grievance Redressal',
    subtitle: 'Draft procedure — confirm committee details before launch.',
    sections: [
      {
        heading: 'Submitting a grievance',
        body: `Students and applicants may submit academic, administrative or campus concerns to the Grievance Redressal Cell at ${SITE.emailDisplay} or call ${SITE.primaryPhone} during office hours (${SITE.officeHours}).`,
      },
      {
        heading: 'Resolution timeline',
        body: 'Each submission is logged, acknowledged and reviewed fairly by the committee. [Add escalation contact and expected response window.]',
      },
    ],
  },
}
