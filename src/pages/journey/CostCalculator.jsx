import { useState } from 'react';
import EnquireButton from '../../components/EnquireButton';
import Icon from '../../components/Icon';
import { ONE_TIME_COSTS } from '../../data/journey';
import { COUNTRIES, SYM } from '../../data/site';
import { lakh, toINR } from '../../lib/format';
import { countryOptions, RangeField, SelectField } from './fields';

const FLIGHT_INR = 70000;

function estimate(v) {
  const c = COUNTRIES[v.country];
  const tuition = c.tuition[0] + (c.tuition[1] - c.tuition[0]) * v.tier;
  const scholarship = tuition * (v.sch / 100);
  const living = c.livingMo * 12 * v.city;
  const local = tuition - scholarship + living;
  const once = v.once ? toINR(ONE_TIME_COSTS[v.country], c.cur) + FLIGHT_INR : 0;
  const rate = v.rate / 1200;
  const months = v.years * 12;
  const emi = v.loan ? (v.loan * rate * (1 + rate) ** months) / ((1 + rate) ** months - 1) : 0;
  return { c, tuition, scholarship, living, local, once, emi, total: toINR(local, c.cur) + once, interest: emi * months - v.loan };
}

const Line = ({ label, children }) => <div className="row-line"><span>{label}</span><b>{children}</b></div>;

export default function CostCalculator() {
  const [v, setV] = useState({ country: 'uk', tier: 0.5, city: 1, once: 1, sch: 0, loan: 2000000, rate: 10.5, years: 10 });
  const set = (name) => (value) => setV((old) => ({ ...old, [name]: name === 'country' ? value : Number(value) }));
  const e = estimate(v);
  const inr = (n) => lakh(toINR(n, e.c.cur));

  return (
    <div className="tool-grid">
      <form className="card" onSubmit={(ev) => ev.preventDefault()}>
        <h2 className="h3" style={{ fontSize: 28 }}>Cost &amp; education-loan calculator</h2>
        <p className="muted small mt-8">Estimate your first-year cost in rupees and a monthly EMI for an education loan.</p>
        <div className="form-grid mt-24">
          <SelectField label="Country" value={v.country} onChange={set('country')} options={countryOptions} />
          <SelectField label="University fee level" value={v.tier} onChange={set('tier')} options={[[0, 'Lower range'], [0.5, 'Average'], [1, 'Upper range']]} />
          <SelectField label="City" value={v.city} onChange={set('city')} options={[[1, 'Average city'], [1.25, 'Major city (London, NYC, Sydney…)']]} />
          <SelectField label="Include one-time costs" value={v.once} onChange={set('once')} options={[[1, 'Yes — visa, insurance, flight'], [0, 'No']]} />
          <RangeField label={<>Scholarship: <b>{v.sch}</b>% of tuition</>} value={v.sch} onChange={set('sch')} min="0" max="50" step="5" />
          <RangeField label={<>Education loan: <b>{lakh(v.loan)}</b></>} value={v.loan} onChange={set('loan')} min="0" max="6000000" step="100000" />
          <SelectField label="Interest rate (p.a.)" value={v.rate} onChange={set('rate')} options={[[9.5, '9.5% (secured)'], [10.5, '10.5%'], [12, '12% (unsecured)']]} />
          <SelectField label="Repayment period" value={v.years} onChange={set('years')} options={[[7, '7 years'], [10, '10 years'], [15, '15 years']]} />
        </div>
        <p className="disclaimer"><Icon name="info" />Indicative exchange rates: £1 = ₹112, $1 = ₹86, CA$1 = ₹62, A$1 = ₹56, €1 = ₹96. Actual loan terms depend on the lender.</p>
      </form>
      <div className="result-card">
        <span className="eyebrow">Estimated first-year cost</span>
        <div className="serif-num mt-16" style={{ fontSize: 52 }}>{lakh(e.total)}</div>
        <p className="muted small mt-8">≈ {SYM[e.c.cur]}{Math.round(e.local).toLocaleString('en-GB')} in {e.c.name} + one-time costs</p>
        <div className="mt-24">
          <Line label="Tuition">{e.tuition ? inr(e.tuition) : '₹0'}</Line>
          {e.scholarship > 0 && <Line label={`Scholarship (${v.sch}%)`}>− {inr(e.scholarship)}</Line>}
          <Line label="Living (12 months)">{inr(e.living)}</Line>
          {e.once > 0 && <Line label="Visa, health cover & flight">{lakh(e.once)}</Line>}
        </div>
        <div className="total"><span>Monthly EMI (after moratorium)</span><b className="serif-num" style={{ fontSize: 30 }}>₹{Math.round(e.emi).toLocaleString('en-IN')}</b></div>
        <p className="muted small mt-8">
          {v.loan
            ? `Loan ${lakh(v.loan)} at ${v.rate}% over ${v.years} years · total interest ≈ ${lakh(e.interest)}. Covers ${Math.min(100, Math.round((v.loan / e.total) * 100))}% of year one.`
            : 'No loan selected.'}
        </p>
        <EnquireButton className="btn btn-primary btn-block mt-24" topic="Education loan assistance">Get loan offers from our lending partners</EnquireButton>
      </div>
    </div>
  );
}
