import { useState } from 'react';
import EnquireButton from '../../components/EnquireButton';
import { Bar, CountryFilter } from '../../components/ui';
import { VISA_DOCUMENTS } from '../../data/journey';
import { COUNTRIES } from '../../data/site';
import { useFadeOnChange } from '../../lib/motion';
import { useStoredState } from '../../lib/useStoredState';

function Checklist({ country }) {
  const [have, setHave] = useStoredState(`ds-docs-${country}`, []);
  const documents = VISA_DOCUMENTS[country];
  const pct = Math.round((have.length / documents.length) * 100);
  const toggle = (i) => setHave(have.includes(i) ? have.filter((x) => x !== i) : [...have, i]);
  return (
    <>
      <div className="card">
        <ul className="doc-check">
          {documents.map(([title, detail], i) => (
            <li key={title} className={have.includes(i) ? 'done' : ''}>
              <label><input type="checkbox" checked={have.includes(i)} onChange={() => toggle(i)} /><span><b>{title}</b><small>{detail}</small></span></label>
            </li>
          ))}
        </ul>
      </div>
      <div className="card">
        <span className="eyebrow">Your readiness</span>
        <div className="serif-num mt-16">{pct}%</div>
        <Bar className="mt-16" pct={pct} />
        <p className="small muted mt-16">
          {pct === 100
            ? 'All documents ready — book a final review before you submit.'
            : `${documents.length - have.length} documents still needed for a ${COUNTRIES[country].name} student visa.`}
        </p>
        <EnquireButton className="btn btn-navy btn-block mt-24" topic="Visa document review">Book a free document review</EnquireButton>
      </div>
    </>
  );
}

export default function DocumentChecklist() {
  const [country, setCountry] = useState('uk');
  const ref = useFadeOnChange(country);
  return (
    <>
      <div className="card-head">
        <div><h2 className="h3" style={{ fontSize: 28 }}>Visa document checklist</h2><p className="muted small">Tick what you already have. Saved per country on this device.</p></div>
        <CountryFilter withAll={false} label="Country" value={country} onChange={setCountry} />
      </div>
      <div className="tool-grid" ref={ref}><Checklist key={country} country={country} /></div>
    </>
  );
}
