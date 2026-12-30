import { addDays } from '../lib/format';

export const LEAD_STAGES = ['New', 'Contacted', 'Counselling done', 'Documents pending', 'Applied', 'Offer received', 'Visa filed', 'Enrolled', 'Lost'];

export const STAGE_BADGE = { New: 'b-blue', Contacted: '', 'Counselling done': '', 'Documents pending': 'b-gold', Applied: 'b-blue', 'Offer received': 'b-green', 'Visa filed': 'b-green', Enrolled: 'b-green', Lost: 'b-red' };

export const LEAD_SOURCES = ['Website', 'Walk-in', 'Event', 'Referral', 'Instagram'];

export const SEED_LEADS = [
  { ref: 'DS-7Q2KD', name: 'Rahul Verma', phone: '+91 90000 11001', email: 'rahul.v@example.com', country: 'uk', level: "Master's", intake: 'Sep 2027', source: 'Walk-in', stage: 'Counselling done', owner: 'Kavya Menon', fu: addDays(0), date: addDays(-6) },
  { ref: 'DS-3MX8A', name: 'Sneha Patil', phone: '+91 90000 11002', email: 'sneha.p@example.com', country: 'canada', level: 'PG Diploma', intake: 'Sep 2027', source: 'Instagram', stage: 'New', owner: 'Sneha Kulkarni', fu: addDays(0), date: addDays(-1) },
  { ref: 'DS-9PL4T', name: 'Aditya Singh', phone: '+91 90000 11003', email: 'aditya.s@example.com', country: 'usa', level: "Master's", intake: 'Sep 2027', source: 'Event', stage: 'Documents pending', owner: 'Arjun Rao', fu: addDays(-1), date: addDays(-20) },
  { ref: 'DS-2HV6N', name: 'Neha Kapoor', phone: '+91 90000 11004', email: 'neha.k@example.com', country: 'uk', level: "Master's", intake: 'Jan 2027', source: 'Referral', stage: 'Visa filed', owner: 'Rahul Iyer', fu: addDays(2), date: addDays(-90) },
  { ref: 'DS-5TR1C', name: 'Ishaan Mehta', phone: '+91 90000 11005', email: 'ishaan.m@example.com', country: 'australia', level: "Master's", intake: 'Feb 2028', source: 'Website', stage: 'Applied', owner: 'Sneha Kulkarni', fu: addDays(3), date: addDays(-35) },
  { ref: 'DS-8WE3J', name: 'Ananya Rao', phone: '+91 90000 11006', email: 'ananya.r@example.com', country: 'germany', level: "Master's", intake: 'Sep 2027', source: 'Website', stage: 'Offer received', owner: 'Elena Lindqvist', fu: addDays(0), date: addDays(-70) },
  { ref: 'DS-1KB9Z', name: 'Mohammed Faiz', phone: '+91 90000 11007', email: 'faiz.m@example.com', country: 'canada', level: "Master's", intake: 'Sep 2027', source: 'Walk-in', stage: 'Contacted', owner: 'Sneha Kulkarni', fu: addDays(1), date: addDays(-3) },
  { ref: 'DS-4CN7Y', name: 'Pooja Nair', phone: '+91 90000 11008', email: 'pooja.n@example.com', country: 'usa', level: 'MBA', intake: 'Sep 2027', source: 'Event', stage: 'New', owner: 'Arjun Rao', fu: addDays(-2), date: addDays(-2) },
  { ref: 'DS-6FG2M', name: 'Kiran Desai', phone: '+91 90000 11009', email: 'kiran.d@example.com', country: 'uk', level: "Bachelor's", intake: 'Sep 2027', source: 'Instagram', stage: 'Lost', owner: 'Kavya Menon', fu: '', date: addDays(-40) },
  { ref: 'DS-0AZ5Q', name: 'Tanvi Shah', phone: '+91 90000 11010', email: 'tanvi.s@example.com', country: 'germany', level: "Master's", intake: 'Sep 2027', source: 'Referral', stage: 'Enrolled', owner: 'Elena Lindqvist', fu: '', date: addDays(-200) }
];

export const TODAYS_SESSIONS = [['10:30', 'Rahul Verma', 'Office · shortlist review'], ['12:00', 'Sneha Patil', 'Video · first counselling'], ['15:00', 'Aditya Singh', 'Office · SOP review'], ['17:30', 'Parents of Pooja Nair', 'Phone · loan options']];
