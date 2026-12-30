import { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { Badge, Ring } from '../../components/ui';
import { COUNTRIES } from '../../data/site';
import { firstYearINR, lakh } from '../../lib/format';
import { countryOptions, RangeField, RESULT_HEADING, SelectField } from './fields';

const FIRST_YEAR_LAKH = (key) => firstYearINR(COUNTRIES[key]) / 1e5;

function profileStrength(v) {
  const pg = v.level === 'PG';
  let s = 30 + ((v.score - 45) / 53) * 45;
  s -= [0, 6, 14, 24][v.backlogs];
  s += { 0: -6, 5.5: -6, 6: 4, 6.5: 10, 7: 14, 7.5: 17 }[v.ielts];
  if (pg) s += [0, 3, 6, 8][v.work];
  s -= [0, 3, 8][v.gap] * (pg && v.work > 0 ? 0.4 : 1);
  const cost = FIRST_YEAR_LAKH(v.country);
  s += v.budget >= cost ? 6 : v.budget >= cost * 0.75 ? -4 : -9;
  return Math.round(Math.max(18, Math.min(95, s)));
}

function verdictFor(pct) {
  if (pct >= 75) return ['Strong profile', 'You are competitive for well-ranked universities. Focus on a strong SOP and early applications to maximise scholarships.'];
  if (pct >= 55) return ['Good profile', 'You have solid options. A balanced shortlist of ambitious, target and safe universities will give you the best results.'];
  if (pct >= 40) return ['Possible with the right plan', 'Admission is realistic with careful university selection. Improving your English score or budget would widen your options.'];
  return ["Let's build your profile", 'Some requirements need work. A counsellor can suggest pathway programmes, colleges or a stronger test score to get you there.'];
}

function BudgetBadge({ budget, country }) {
  const cost = FIRST_YEAR_LAKH(country);
  if (budget >= cost) return <Badge tone="green">Within budget</Badge>;
  if (budget >= cost * 0.75) return <Badge tone="gold">Needs scholarship</Badge>;
  return <Badge tone="red">Over budget</Badge>;
}

export default function EligibilityChecker() {
  const { openEnquiry } = useSite();
  const [v, setV] = useState({ level: 'PG', country: 'uk', score: 70, backlogs: 0, ielts: 6.5, work: 0, budget: 40, gap: 0 });
  const set = (name) => (value) => setV((old) => ({ ...old, [name]: value }));
  const setNumber = (name) => (value) => set(name)(Number(value));

  const pct = profileStrength(v);
  const [verdict, text] = verdictFor(pct);

  return (
    <div className="tool-grid">
      <form className="card" onSubmit={(e) => e.preventDefault()}>
        <h2 className="h3" style={{ fontSize: 28 }}>Check your eligibility</h2>
        <p className="muted small mt-8">An instant estimate based on typical admission criteria. A counsellor will confirm it for free.</p>
        <div className="form-grid mt-24">
          <SelectField label="I want to study" value={v.level} onChange={set('level')} options={[['PG', "Master's"], ['UG', "Bachelor's"]]} />
          <SelectField label="Preferred country" value={v.country} onChange={set('country')} options={countryOptions} />
          <RangeField label={<>Latest academic score: <b>{v.score}</b>%</>} value={v.score} onChange={set('score')} min="45" max="98" />
          <SelectField label="Backlogs" value={v.backlogs} onChange={setNumber('backlogs')} options={[[0, 'None'], [1, '1 – 3'], [2, '4 – 8'], [3, 'More than 8']]} />
          <SelectField label="IELTS overall (or equivalent)" value={v.ielts} onChange={setNumber('ielts')} options={[[0, 'Not taken yet'], [5.5, '5.5'], [6, '6.0'], [6.5, '6.5'], [7, '7.0'], [7.5, '7.5+']]} />
          <SelectField label="Work experience" value={v.work} onChange={setNumber('work')} options={[[0, 'None'], [1, 'Under 2 years'], [2, '2 – 4 years'], [3, '5+ years']]} />
          <SelectField label="Budget per year (tuition + living)" value={v.budget} onChange={setNumber('budget')} options={[[15, 'Up to ₹15 L'], [25, '₹15 – 25 L'], [40, '₹25 – 40 L'], [60, '₹40 L+']]} />
          <SelectField full label="Gap after last qualification" value={v.gap} onChange={setNumber('gap')} options={[[0, 'No gap'], [1, '1 – 2 years'], [2, '3+ years']]} />
        </div>
      </form>
      <div className="result-card">
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <Ring pct={pct} />
          <div><span className="eyebrow">Profile strength</span><h3 className="h3 mt-8" style={{ color: '#fff' }}>{verdict}</h3></div>
        </div>
        <p className="muted small mt-16">{text}{v.ielts === 0 && ' Taking IELTS/PTE is your most important next step.'}</p>
        <h4 className="mt-24" style={RESULT_HEADING}>Country fit for your budget</h4>
        <div className="mt-8">
          {Object.entries(COUNTRIES).map(([k, c]) => (
            <div key={k} className="req-row"><span>{c.name} <span style={{ color: 'rgba(255,255,255,.55)' }}>· ~{lakh(firstYearINR(c))}/yr</span></span><BudgetBadge budget={v.budget} country={k} /></div>
          ))}
        </div>
        <button
          type="button" className="btn btn-primary btn-block mt-24"
          onClick={() => openEnquiry({ country: v.country, topic: `Eligibility check: ${pct}% (${COUNTRIES[v.country].name})`, title: 'Confirm my eligibility' })}
        >
          Get this confirmed by a counsellor
        </button>
      </div>
    </div>
  );
}
