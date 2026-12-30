import { useState } from 'react';
import EnquireButton from '../../components/EnquireButton';
import Icon from '../../components/Icon';
import { Badge, CountryFilter } from '../../components/ui';
import { SCHOLARSHIPS } from '../../data/journey';
import { COUNTRIES } from '../../data/site';
import { useFlipList } from '../../lib/motion';

export default function Scholarships() {
  const [country, setCountry] = useState('all');
  const [list, capture] = useFlipList();
  return (
    <>
      <div className="card-head">
        <div><h2 className="h3" style={{ fontSize: 28 }}>Scholarship finder</h2><p className="muted small">Popular scholarships for Indian students. Your counsellor checks eligibility and deadlines for you.</p></div>
        <CountryFilter value={country} onChange={(c) => { capture(); setCountry(c); }} />
      </div>
      <div ref={list}>
        {SCHOLARSHIPS.filter((s) => country === 'all' || s.c === country).map((s) => (
          <article key={s.n} className="card scholar" data-flip-id={s.n}>
            <div>
              <Badge tone="blue">{COUNTRIES[s.c].name}</Badge>
              <h3 className="h4 mt-8">{s.n}</h3>
              <div className="kv">
                <span><Icon name="payments" /><b style={{ color: 'var(--ink)' }}>{s.amt}</b></span>
                <span><Icon name="person" />{s.who}</span>
                <span><Icon name="event" />{s.when}</span>
              </div>
            </div>
            <EnquireButton className="btn btn-outline btn-sm" country={s.c} topic={`Scholarship: ${s.n}`} title="Check if I qualify">Check if I qualify</EnquireButton>
          </article>
        ))}
      </div>
      <p className="disclaimer"><Icon name="info" />Amounts and timelines are indicative and set by each scholarship provider. Always confirm on the official scholarship page.</p>
    </>
  );
}
