export const APPLICATION_STEPS = ['Applied', 'Review', 'Offer', 'Accepted', 'Visa', 'Enrolled'];

export const INITIAL_APPS = [
  { id: 'tum', uni: 'Technical University of Munich', course: 'MSc Informatics', img: '/assets/img/tum.jpg', stage: 2, note: 'Offer received · reply by 15 Jan 2027' },
  { id: 'rwth', uni: 'RWTH Aachen University', course: 'MSc Computer Science', img: '/assets/img/rwth-lab.jpg', stage: 2, note: 'Offer received · reply by 31 Jan 2027' },
  { id: 'man', uni: 'University of Manchester', course: 'MSc Data Science', img: '/assets/img/manchester.jpg', stage: 1, note: 'Under review · decision expected Feb 2027' },
  { id: 'leeds', uni: 'University of Leeds', course: 'MSc Business Analytics', img: '/assets/img/uk.jpg', stage: 0, note: 'Submitted 2 Dec 2026' }
];

export const INITIAL_DOCS = [
  { n: 'Passport', s: 'ok' }, { n: 'Academic transcripts', s: 'ok' }, { n: 'IELTS TRF (7.0)', s: 'ok' }, { n: 'APS certificate', s: 'ok' },
  { n: 'Statement of purpose (v3)', s: 'review' }, { n: 'Blocked account confirmation', s: 'missing' }, { n: 'Health insurance certificate', s: 'missing' }
];

export const INITIAL_TASKS = [
  { t: 'Complete SOP v3 corrections', due: '5 Jan 2027', done: true },
  { t: 'Accept one of your offers', due: '15 Jan 2027', done: false },
  { t: 'Open blocked account (€11,904)', due: '20 Jan 2027', done: false },
  { t: 'Buy health insurance for the visa', due: '25 Jan 2027', done: false },
  { t: 'Book embassy visa appointment', due: 'Feb 2027', done: false }
];

export const INITIAL_MESSAGES = [
  { me: false, t: 'Hi Aarav, congratulations on both German offers! Let\'s compare them on our next call.', at: '18 Dec, 10:12' },
  { me: true, t: 'Thanks Elena! I\'m leaning towards TUM. I\'ve also started the blocked account with the bank.', at: '18 Dec, 10:40' },
  { me: false, t: 'Great. Upload the confirmation here once it arrives and I\'ll verify it the same day.', at: '18 Dec, 11:02' }
];
