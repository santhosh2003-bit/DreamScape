import { COUNTRIES, RATES, SYM } from '../data/site';

export const toINR = (n, cur) => n * (RATES[cur] || 1);
export const lakh = (inr) => (inr >= 1e7 ? `₹${(inr / 1e7).toFixed(2)} Cr` : `₹${(inr / 1e5).toFixed(1)} L`);
export const money = (n, cur) => (n === 0 ? 'No tuition' : `${SYM[cur]}${Number(n).toLocaleString('en-GB')}`);
export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

export const avgTuition = (c) => (c.tuition[0] + c.tuition[1]) / 2;
export const firstYearINR = (c) => toINR(avgTuition(c) + c.livingMo * 12, c.cur);
export const tuitionRange = (c) =>
  `${c.tuition[0] === 0 ? '₹0' : lakh(toINR(c.tuition[0], c.cur))} – ${lakh(toINR(c.tuition[1], c.cur))}`;
export const countryName = (key) => COUNTRIES[key]?.name || 'Not decided';

/* Dates are handled as local-time YYYY-MM-DD strings. */
export const isoDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return isoDate(d);
};
export const fmtDate = (iso) =>
  new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
export const fmtDateTime = (d) =>
  new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
