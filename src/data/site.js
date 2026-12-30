// Shared content: replace the contact details with the real ones.

export const CONTACT = {
  phone: '+91 98765 43210',
  tel: '+919876543210',
  email: 'counselling@dreamscapeoverseas.com',
  hours: 'Mon–Sat · 10:00–19:00 IST'
};

// Indicative INR rates

export const RATES = { GBP: 112, USD: 86, CAD: 62, AUD: 56, EUR: 96 };

export const SYM = { GBP: '£', USD: '$', CAD: 'CA$', AUD: 'A$', EUR: '€' };

export const COUNTRIES = {
  uk: {
    name: 'United Kingdom', short: 'UK', img: '/assets/img/uk.jpg', cur: 'GBP',
    tagline: 'One-year Master\'s degrees and globally recognised universities.',
    tuition: [15000, 38000], livingMo: 1300,
    facts: {
      tuition: '£15,000 – £38,000 / yr', living: '£1,136 – £1,483 / month', psw: 'Graduate Route — 18 months (from Jan 2027)',
      intakes: 'September · January · May', visa: 'Student visa', work: '20 hrs/week during term',
      english: 'IELTS 6.0 – 7.0 or equivalent', duration: 'Master\'s 1 yr · Bachelor\'s 3 yrs', processing: 'About 3 weeks'
    },
    courses: ['Data Science', 'Business Analytics', 'Finance', 'Computer Science', 'Public Health', 'Management'],
    why: ['Save a full year with 1-year Master\'s programmes', 'Many universities accept 60%+ in Indian degrees', 'Scholarships of £2,000 – £10,000 are common', 'No GRE / GMAT for most taught Master\'s'],
    reqs: ['Bachelor\'s degree (usually 55–65%+)', 'IELTS / PTE / TOEFL scores', 'Statement of purpose & 2 references', 'CAS from university + funds for 9 months', 'TB test certificate'],
    scholarships: ['Chevening', 'GREAT Scholarships', 'Commonwealth Scholarships', 'University merit awards']
  },
  usa: {
    name: 'United States', short: 'USA', img: '/assets/img/usa.jpg', cur: 'USD',
    tagline: 'The widest choice of programmes, research and STEM careers.',
    tuition: [25000, 55000], livingMo: 1600,
    facts: {
      tuition: '$25,000 – $55,000 / yr', living: '$1,200 – $2,000 / month', psw: 'OPT 12 months + 24-month STEM extension',
      intakes: 'Fall (Aug) · Spring (Jan)', visa: 'F-1 student visa', work: '20 hrs/week on campus',
      english: 'TOEFL 80–100 / IELTS 6.5–7.0', duration: 'Master\'s 1.5–2 yrs · Bachelor\'s 4 yrs', processing: 'Interview-slot dependent'
    },
    courses: ['Computer Science', 'Data Science', 'Engineering Management', 'MBA', 'Information Systems', 'Biotechnology'],
    why: ['Up to 3 years of work rights for STEM graduates', 'Teaching & research assistantships reduce cost', 'Flexible curriculum and strong industry links', 'Large Indian alumni network'],
    reqs: ['16 years of education for most Master\'s', 'TOEFL / IELTS / Duolingo (as accepted)', 'GRE / GMAT where required', 'I-20 + proof of funds for year 1', 'DS-160 and visa interview'],
    scholarships: ['Fulbright-Nehru Fellowships', 'Graduate assistantships', 'University merit scholarships', 'Departmental fellowships']
  },
  canada: {
    name: 'Canada', short: 'Canada', img: '/assets/img/canada.jpg', cur: 'CAD',
    tagline: 'Co-op study, post-graduation work permits and a welcoming society.',
    tuition: [20000, 40000], livingMo: 1910,
    facts: {
      tuition: 'CA$20,000 – CA$40,000 / yr', living: 'CA$22,895 / yr proof of funds', psw: 'PGWP — up to 3 years',
      intakes: 'September · January · May', visa: 'Study permit (with PAL/TAL)', work: '24 hrs/week off campus',
      english: 'IELTS 6.5 (no band below 6.0)', duration: 'PG Diploma 1–2 yrs · Master\'s 1–2 yrs', processing: '4 – 8 weeks'
    },
    courses: ['Project Management', 'Data Analytics', 'Supply Chain', 'Computer Engineering', 'Business', 'Healthcare'],
    why: ['Co-op terms give paid Canadian work experience', 'Up to 3-year post-graduation work permit', 'Colleges and universities for every budget', 'Clear pathways for skilled graduates'],
    reqs: ['Letter of acceptance from a DLI', 'Provincial attestation letter (PAL/TAL)', 'GIC / proof of funds', 'IELTS / PTE / CELPIP scores', 'Medical examination'],
    scholarships: ['University entrance awards', 'Ontario Graduate Scholarship', 'Vanier (PhD)', 'College merit bursaries']
  },
  australia: {
    name: 'Australia', short: 'Australia', img: '/assets/img/australia.jpg', cur: 'AUD',
    tagline: 'Strong graduate work rights and high quality of life.',
    tuition: [30000, 50000], livingMo: 2475,
    facts: {
      tuition: 'A$30,000 – A$50,000 / yr', living: 'A$29,710 / yr (visa requirement)', psw: 'Temporary Graduate visa — 2 to 3 years',
      intakes: 'February · July · November', visa: 'Student visa (subclass 500)', work: '48 hrs per fortnight',
      english: 'IELTS 6.5 / PTE 58+', duration: 'Master\'s 1.5–2 yrs · Bachelor\'s 3 yrs', processing: '4 – 6 weeks'
    },
    courses: ['Information Technology', 'Business Analytics', 'Engineering', 'Nursing', 'Accounting', 'Cyber Security'],
    why: ['Merit scholarships of 20–30% are common', 'Two- to three-year graduate work rights', 'Study in cities ranked highly for students', 'Part-time work allowed during study'],
    reqs: ['Offer letter + Confirmation of Enrolment (CoE)', 'Genuine Student (GS) statement', 'OSHC health cover', 'IELTS / PTE / TOEFL scores', 'Financial capacity evidence'],
    scholarships: ['Australia Awards', 'Destination Australia', 'University merit scholarships (20–30%)', 'Vice-Chancellor\'s awards']
  },
  germany: {
    name: 'Germany', short: 'Germany', img: '/assets/img/germany.jpg', cur: 'EUR',
    tagline: 'Low or no tuition at public universities and a strong engineering economy.',
    tuition: [0, 12000], livingMo: 992,
    facts: {
      tuition: '€0 at most public universities (semester fee €150–350)', living: '€992 / month blocked account', psw: '18-month job-seeker residence permit',
      intakes: 'Winter (Oct) · Summer (Apr)', visa: 'National (study) visa', work: '140 full days per year',
      english: 'IELTS 6.5 for English-taught Master\'s', duration: 'Master\'s 2 yrs · Bachelor\'s 3–4 yrs', processing: '6 – 12 weeks'
    },
    courses: ['Mechanical Engineering', 'Computer Science', 'Automotive', 'Data Science', 'Renewable Energy', 'MBA'],
    why: ['Most public universities charge no tuition', 'Strong demand for engineers and IT graduates', 'English-taught Master\'s widely available', 'Live and work anywhere in the Schengen area'],
    reqs: ['APS certificate (for Indian students)', 'Bachelor\'s with relevant credits', 'IELTS / TOEFL (or German B2–C1)', 'Blocked account (Sperrkonto) of €11,904', 'Health insurance'],
    scholarships: ['DAAD Scholarships', 'Deutschlandstipendium', 'Erasmus+', 'Heinrich Böll Foundation']
  }
};

export const CODE = { uk: 'UK', usa: 'US', canada: 'CA', australia: 'AU', germany: 'DE' };

export const PSW = { uk: '18 months', usa: 'Up to 3 yrs (STEM)', canada: 'Up to 3 years', australia: '2 – 3 years', germany: '18 months' };

export const PSW_MONTHS = { uk: 18, usa: 36, canada: 36, australia: 30, germany: 18 };

export const PSW_SHORT = { uk: '18 months', usa: '1 – 3 years (STEM)', canada: 'Up to 3 years', australia: '2 – 3 years', germany: '18 months' };

export const SPECIALIST = { uk: 'Kavya Menon', usa: 'Arjun Rao', canada: 'Sneha Kulkarni', australia: 'Sneha Kulkarni', germany: 'Elena Lindqvist' };

export const COURSES = [
  { id: 'man-ds', uni: 'University of Manchester', course: 'MSc Data Science', country: 'uk', level: 'PG', field: 'Data & Analytics', fee: 34000, dur: '1 year', intakes: 'Sep', ielts: 7.0, img: '/assets/img/manchester.jpg', sch: true },
  { id: 'gla-fin', uni: 'University of Glasgow', course: 'MSc Finance', country: 'uk', level: 'PG', field: 'Business & Finance', fee: 31000, dur: '1 year', intakes: 'Sep', ielts: 6.5, img: '/assets/img/uk.jpg', sch: true },
  { id: 'lee-ba', uni: 'University of Leeds', course: 'MSc Business Analytics', country: 'uk', level: 'PG', field: 'Data & Analytics', fee: 31500, dur: '1 year', intakes: 'Sep · Jan', ielts: 6.5, img: '/assets/img/uk.jpg', sch: false },
  { id: 'lee-cs', uni: 'University of Leeds', course: 'BSc Computer Science', country: 'uk', level: 'UG', field: 'Computer Science & IT', fee: 31000, dur: '3 years', intakes: 'Sep', ielts: 6.0, img: '/assets/img/uk.jpg', sch: false },
  { id: 'asu-cs', uni: 'Arizona State University', course: 'MS Computer Science', country: 'usa', level: 'PG', field: 'Computer Science & IT', fee: 34000, dur: '2 years', intakes: 'Aug · Jan', ielts: 6.5, img: '/assets/img/usa.jpg', sch: true },
  { id: 'neu-is', uni: 'Northeastern University', course: 'MS Information Systems', country: 'usa', level: 'PG', field: 'Computer Science & IT', fee: 42000, dur: '2 years', intakes: 'Sep · Jan', ielts: 6.5, img: '/assets/img/usa.jpg', sch: false },
  { id: 'asu-bus', uni: 'Arizona State University', course: 'BS Business Data Analytics', country: 'usa', level: 'UG', field: 'Data & Analytics', fee: 33000, dur: '4 years', intakes: 'Aug', ielts: 6.0, img: '/assets/img/usa.jpg', sch: true },
  { id: 'uoft-ece', uni: 'University of Toronto', course: 'MEng Electrical & Computer Eng.', country: 'canada', level: 'PG', field: 'Engineering', fee: 62000, dur: '1.5 years', intakes: 'Sep', ielts: 7.0, img: '/assets/img/canada.jpg', sch: false },
  { id: 'ubc-mds', uni: 'University of British Columbia', course: 'Master of Data Science', country: 'canada', level: 'PG', field: 'Data & Analytics', fee: 52000, dur: '10 months', intakes: 'Sep', ielts: 6.5, img: '/assets/img/canada.jpg', sch: false },
  { id: 'con-pm', uni: 'Conestoga College', course: 'PG Diploma — Project Management', country: 'canada', level: 'Diploma', field: 'Business & Finance', fee: 17000, dur: '1 year', intakes: 'Sep · Jan · May', ielts: 6.5, img: '/assets/img/canada.jpg', sch: false },
  { id: 'unsw-it', uni: 'UNSW Sydney', course: 'Master of Information Technology', country: 'australia', level: 'PG', field: 'Computer Science & IT', fee: 52000, dur: '2 years', intakes: 'Feb · Jun · Sep', ielts: 6.5, img: '/assets/img/unsw.jpg', sch: true },
  { id: 'mon-ba', uni: 'Monash University', course: 'Master of Business Analytics', country: 'australia', level: 'PG', field: 'Data & Analytics', fee: 50000, dur: '2 years', intakes: 'Feb · Jul', ielts: 6.5, img: '/assets/img/australia.jpg', sch: true },
  { id: 'mel-eng', uni: 'University of Melbourne', course: 'Master of Engineering (Mechanical)', country: 'australia', level: 'PG', field: 'Engineering', fee: 51000, dur: '3 years', intakes: 'Feb · Jul', ielts: 6.5, img: '/assets/img/australia.jpg', sch: true },
  { id: 'tum-inf', uni: 'Technical University of Munich', course: 'MSc Informatics', country: 'germany', level: 'PG', field: 'Computer Science & IT', fee: 12000, dur: '2 years', intakes: 'Oct · Apr', ielts: 6.5, img: '/assets/img/tum.jpg', sch: false },
  { id: 'rwth-cs', uni: 'RWTH Aachen University', course: 'MSc Computer Science', country: 'germany', level: 'PG', field: 'Computer Science & IT', fee: 0, dur: '2 years', intakes: 'Oct', ielts: 6.5, img: '/assets/img/rwth-lab.jpg', sch: false },
  { id: 'rwth-me', uni: 'RWTH Aachen University', course: 'MSc Automotive Engineering', country: 'germany', level: 'PG', field: 'Engineering', fee: 0, dur: '2 years', intakes: 'Oct', ielts: 6.5, img: '/assets/img/rwth-lab.jpg', sch: false }
];

export const COUNSELLORS = [
  { name: 'Kavya Menon', role: 'Head Counsellor · UK & Ireland', yrs: 12, guided: '1,400+', langs: 'English, Hindi, Malayalam', tags: ['UK', 'Ireland', 'Scholarships'] },
  { name: 'Arjun Rao', role: 'Senior Counsellor · USA', yrs: 9, guided: '900+', langs: 'English, Telugu, Hindi', tags: ['USA', 'STEM', 'Assistantships'] },
  { name: 'Sneha Kulkarni', role: 'Counsellor · Canada & Australia', yrs: 8, guided: '850+', langs: 'English, Marathi, Hindi', tags: ['Canada', 'Australia', 'Co-op'] },
  { name: 'Elena Lindqvist', role: 'Germany & Europe Desk', yrs: 7, guided: '600+', langs: 'English, German, Swedish', tags: ['Germany', 'APS', 'Blocked account'] },
  { name: 'Rahul Iyer', role: 'Visa & Compliance Lead', yrs: 10, guided: '2,000+ visas', langs: 'English, Tamil, Hindi', tags: ['Visa', 'Mock interviews'] },
  { name: 'Farah Siddiqui', role: 'Scholarships & Education Loans', yrs: 6, guided: '700+', langs: 'English, Urdu, Hindi', tags: ['Loans', 'Scholarships'] }
];

export const EVENTS = [
  { id: 'ev-uk', d: '10', m: 'Jan', title: 'UK September 2027 intake — applications webinar', where: 'Online (Zoom)', time: 'Sat · 11:00 AM IST', tag: 'Webinar', country: 'uk' },
  { id: 'ev-de', d: '17', m: 'Jan', title: 'Study in Germany: public universities, APS and blocked account', where: 'Online (Zoom)', time: 'Sun · 6:00 PM IST', tag: 'Webinar', country: 'germany' },
  { id: 'ev-cau', d: '24', m: 'Jan', title: 'Canada & Australia spot profile assessment day', where: 'Bengaluru office, Indiranagar', time: 'Sat · 10:00 AM – 5:00 PM', tag: 'In person', country: 'canada' },
  { id: 'ev-us', d: '31', m: 'Jan', title: 'USA Fall 2027: assistantships & scholarships masterclass', where: 'Hyderabad office + Online', time: 'Sat · 4:00 PM IST', tag: 'Hybrid', country: 'usa' }
];

export const OFFICES = [
  { city: 'Bengaluru (Head office)', area: '100 Feet Road, Indiranagar' },
  { city: 'Hyderabad', area: 'Hitech City Road, Madhapur' },
  { city: 'Pune', area: 'North Main Road, Koregaon Park' },
  { city: 'Chennai', area: 'Usman Road, T. Nagar' }
];
