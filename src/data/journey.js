export const ROADMAP_STAGES = [
  { t: 'Research & counselling', m: 12, d: 'Understand your options and set a realistic target list.', tasks: ['Book a free counselling session', 'Decide country and course area', 'Set your total budget with family', 'Check eligibility for target universities'] },
  { t: 'English test & shortlist', m: 10, d: 'Lock in your test score and a balanced university list.', tasks: ['Book IELTS / PTE / TOEFL', 'Take two full mock tests', 'Achieve your target score', 'Finalise 6–8 universities with your counsellor'] },
  { t: 'Applications', m: 8, d: 'Strong documents submitted well before deadlines.', tasks: ['Write and review your SOP', 'Request 2–3 recommendation letters', 'Prepare transcripts and degree documents', 'Submit all applications'] },
  { t: 'Offers & funding', m: 6, d: 'Choose the best offer and secure your finances.', tasks: ['Compare offers with your counsellor', 'Apply for scholarships', 'Get an education loan sanction letter', 'Accept your offer and pay the deposit'] },
  { t: 'Visa', m: 3, d: 'A complete, consistent visa file.', tasks: ['Receive CAS / I-20 / CoE / admission letter', 'Arrange proof of funds', 'Complete the visa form and book an appointment', 'Attend a mock visa interview'] },
  { t: 'Enrolment', m: 1, d: 'Final steps before your course begins.', tasks: ['Confirm accommodation', 'Arrange health insurance', 'Pay remaining tuition / first instalment', 'Attend the pre-enrolment briefing'] }
];

// Visa + health cover, local currency

export const ONE_TIME_COSTS = { uk: 1300, usa: 2535, canada: 900, australia: 2700, germany: 1515 };

export const SCHOLARSHIPS = [
  { n: 'Chevening Scholarships', c: 'uk', amt: 'Full tuition + living stipend', who: 'Master\'s · 2+ years work experience', when: 'Applications usually open Aug, close early Nov' },
  { n: 'GREAT Scholarships', c: 'uk', amt: '£10,000 towards tuition', who: 'Master\'s at participating universities', when: 'Spring, varies by university' },
  { n: 'University merit awards (UK)', c: 'uk', amt: '£2,000 – £10,000', who: 'Strong academics, automatic or by essay', when: 'With your application' },
  { n: 'Fulbright-Nehru Master\'s Fellowships', c: 'usa', amt: 'Tuition, living, travel', who: 'Master\'s · leadership & work experience', when: 'Usually closes mid-May' },
  { n: 'Graduate assistantships', c: 'usa', amt: 'Tuition waiver + monthly stipend', who: 'MS / PhD · research or teaching role', when: 'With application or after arrival' },
  { n: 'University entrance scholarships', c: 'canada', amt: 'CA$5,000 – CA$20,000', who: 'High academic scores', when: 'With your application' },
  { n: 'Ontario Graduate Scholarship', c: 'canada', amt: 'Up to CA$15,000 / yr', who: 'Graduate students in Ontario', when: 'Varies by university' },
  { n: 'University merit scholarships (Australia)', c: 'australia', amt: '20 – 30% tuition reduction', who: 'Good academics, often automatic', when: 'With your application' },
  { n: 'Destination Australia', c: 'australia', amt: 'A$15,000 per year', who: 'Study at regional campuses', when: 'Varies by institution' },
  { n: 'DAAD Scholarships', c: 'germany', amt: '€992 / month + insurance & travel', who: 'Graduates with 2+ years experience (some programmes)', when: 'Typically Aug – Oct' },
  { n: 'Deutschlandstipendium', c: 'germany', amt: '€300 / month', who: 'High-achieving enrolled students', when: 'Set by each university' }
];

// [destination, overall band, minimum band]

export const IELTS_REQUIREMENTS = [['UK — most universities', 6.0, 5.5], ['UK — top universities', 7.0, 6.5], ['USA', 6.5, 6.0], ['Canada', 6.5, 6.0], ['Australia', 6.5, 6.0], ['Germany (English-taught)', 6.5, 6.0]];

export const COACHING_BATCHES = ['Weekday · 7–9 AM · 4 seats left', 'Weekday · 6–8 PM · 2 seats left', 'Weekend · 10 AM–1 PM · 6 seats left'];

export const VISA_DOCUMENTS = {
  uk: [['Passport', 'Valid for the full course'], ['CAS from your university', 'Confirmation of Acceptance for Studies'], ['Proof of funds', 'Tuition balance + 9 months living, held 28 days'], ['Academic transcripts & degree', 'As listed on your CAS'], ['English test score', 'If required by your CAS'], ['TB test certificate', 'From an approved clinic'], ['Immigration Health Surcharge receipt', 'Paid during the online application']],
  usa: [['Passport', 'Valid 6 months beyond your stay'], ['Form I-20', 'Signed by you and the university'], ['SEVIS fee receipt', 'I-901 payment'], ['DS-160 confirmation', 'With barcode'], ['Proof of funds', 'Bank statements / loan sanction'], ['Academic documents', 'Transcripts, degree, test scores'], ['Visa interview appointment', 'Confirmation page']],
  canada: [['Passport', 'Valid for your study period'], ['Letter of acceptance', 'From a designated learning institution'], ['Provincial attestation letter', 'PAL / TAL'], ['Proof of funds', 'GIC + first-year tuition receipt'], ['English test score', 'IELTS / PTE / CELPIP'], ['Medical exam', 'From a panel physician'], ['Biometrics', 'Booked after submission']],
  australia: [['Passport', 'Valid for your study period'], ['Confirmation of Enrolment (CoE)', 'Issued after deposit'], ['Genuine Student statement', 'Answers to the GS questions'], ['OSHC health cover', 'For the full visa duration'], ['Proof of funds', 'Tuition, living and travel'], ['English test score', 'IELTS / PTE / TOEFL'], ['Academic documents', 'Transcripts and certificates']],
  germany: [['Passport', 'Valid for your study period'], ['Admission letter', 'From a German university'], ['APS certificate', 'Mandatory for Indian students'], ['Blocked account confirmation', '€11,904 for one year'], ['Health insurance', 'Travel cover + statutory on enrolment'], ['Academic documents', 'Transcripts, degree, test scores'], ['Motivation letter & CV', 'For the embassy file']]
};
