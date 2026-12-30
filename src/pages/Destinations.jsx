import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import EnquireButton from '../components/EnquireButton';
import Icon from '../components/Icon';
import { Breadcrumb } from '../components/ui';
import { CODE, COUNSELLORS, COUNTRIES, PSW, PSW_MONTHS, PSW_SHORT, SPECIALIST, SYM } from '../data/site';
import { avgTuition, initials, lakh, toINR, tuitionRange } from '../lib/format';
import { useFadeOnChange, useFlipList, useReveal } from '../lib/motion';

const KEYS = Object.keys(COUNTRIES);
const FACTS = [
  ['tuition', 'payments', 'Tuition'], ['living', 'home', 'Living costs'], ['psw', 'work', 'Post-study work'],
  ['intakes', 'event', 'Intakes'], ['english', 'translate', 'English requirement'], ['work', 'schedule', 'Work while studying'],
];
const ROWS = KEYS.map((k) => {
  const c = COUNTRIES[k];
  return { k, name: c.name, tuition: toINR(avgTuition(c), c.cur), living: toINR(c.livingMo * 12, c.cur), psw: PSW_MONTHS[k] };
});
const COLUMNS = [['name', 'Country'], ['tuition', 'Avg. tuition / yr'], ['living', 'Living / yr'], ['psw', 'Post-study work']];

function CountryPicker({ active, onPick }) {
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = KEYS[(KEYS.indexOf(active) + step + KEYS.length) % KEYS.length];
    onPick(next);
    document.getElementById(`cp-${next}`).focus();
  };
  return (
    <div className="country-pick" role="tablist" aria-label="Choose a country" onKeyDown={onKeyDown}>
      {KEYS.map((k) => {
        const c = COUNTRIES[k];
        return (
          <button key={k} type="button" className="ctry" role="tab" id={`cp-${k}`} aria-selected={k === active} onClick={() => onPick(k)}>
            <span className="code">{CODE[k]}</span>
            <b className="name">{c.name}</b>
            <dl>
              <div><dt>Tuition / yr</dt><dd>{tuitionRange(c)}</dd></div>
              <div><dt>Work after study</dt><dd>{PSW[k]}</dd></div>
              <div><dt>Intakes</dt><dd>{c.facts.intakes.replace(/ \([^)]*\)/g, '').split(' · ').slice(0, 2).join(' · ')}</dd></div>
            </dl>
          </button>
        );
      })}
    </div>
  );
}

function CountryPanel({ country }) {
  const ref = useFadeOnChange(country);
  const c = COUNTRIES[country];
  const specialist = COUNSELLORS.find((x) => x.name === SPECIALIST[country]);
  return (
    <div className="country-panel" id="country-panel" role="tabpanel" aria-live="polite" aria-labelledby={`cp-${country}`} ref={ref}>
      <div className="card">
        <div className="card-head" style={{ margin: 0 }}>
          <h2 className="h2">{c.name}</h2>
          <Link className="btn btn-outline btn-sm" to={`/universities?country=${country}`}>View {c.short} courses <Icon name="arrow_forward" className="go" /></Link>
        </div>
        <div className="facts-grid">
          {FACTS.map(([f, icon, label]) => <div key={f} className="fact"><span><Icon name={icon} />{label}</span><b>{c.facts[f]}</b></div>)}
        </div>
        <h3 className="h4 mt-32">Popular courses</h3>
        <div className="pill-list mt-16">{c.courses.map((x) => <span key={x}>{x}</span>)}</div>
        <p className="disclaimer"><Icon name="info" />Indicative figures, reviewed Dec 2026.</p>
      </div>
      <div style={{ display: 'grid', gap: 20 }}>
        <div className="card">
          <h3 className="h4">Documents you'll need</h3>
          <ul className="req-list mt-8">{c.reqs.map((r) => <li key={r}><Icon name="description" />{r}</li>)}</ul>
        </div>
        <div className="card card-navy">
          <span className="eyebrow">Your {c.short} specialist</span>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 16 }}>
            <span className="avatar lg">{initials(specialist.name)}</span>
            <div><b style={{ fontSize: 17 }}>{specialist.name}</b><br /><span className="small" style={{ color: 'rgba(255,255,255,.7)' }}>{specialist.role} · {specialist.yrs} yrs</span></div>
          </div>
          <EnquireButton className="btn btn-primary btn-block mt-24" country={country} topic={`Study in ${c.name}`} title={`Talk to our ${c.short} specialist`}>Book a free session</EnquireButton>
        </div>
      </div>
    </div>
  );
}

function CompareTable() {
  const [sort, setSort] = useState({ key: '', dir: 1 });
  const [body, capture] = useFlipList();
  const rows = sort.key
    ? [...ROWS].sort((a, b) => (typeof a[sort.key] === 'string' ? a[sort.key].localeCompare(b[sort.key]) : a[sort.key] - b[sort.key]) * sort.dir)
    : ROWS;
  const sortBy = (key) => {
    capture();
    setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));
  };
  return (
    <div className="table-wrap">
      <table className="table" style={{ minWidth: 860 }}>
        <thead>
          <tr>
            {COLUMNS.map(([key, label]) => (
              <th key={key} aria-sort={sort.key === key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined}>
                <button type="button" className="th-sort" onClick={() => sortBy(key)}>{label} <Icon name="arrow_upward" /></button>
              </th>
            ))}
            <th>Intakes</th><th>Part-time work</th><th />
          </tr>
        </thead>
        <tbody ref={body}>
          {rows.map((r) => {
            const c = COUNTRIES[r.k];
            return (
              <tr key={r.k} data-flip-id={r.k}>
                <td><b>{c.name}</b></td>
                <td>{lakh(r.tuition)}<small>{c.facts.tuition.split(' / ')[0]}</small></td>
                <td>{lakh(r.living)}<small>{SYM[c.cur]}{Math.round(c.livingMo * 12).toLocaleString('en-GB')} / yr</small></td>
                <td>{PSW_SHORT[r.k]}</td><td>{c.facts.intakes}</td><td>{c.facts.work}</td>
                <td><Link className="link-arrow" to={`#${r.k}`} replace>Details</Link></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function Destinations() {
  const main = useReveal();
  const picker = useRef(null);
  const { hash, key, state } = useLocation();
  const navigate = useNavigate();
  // The selected country lives in the URL: /destinations#germany
  const fromUrl = COUNTRIES[hash.slice(1)] ? hash.slice(1) : null;
  const active = fromUrl ?? 'uk';

  useEffect(() => {
    if (!fromUrl || state?.keepScroll) return;
    const timer = setTimeout(() => picker.current.scrollIntoView({ behavior: 'smooth' }), 100);
    return () => clearTimeout(timer);
  }, [fromUrl, key, state]);

  return (
    <main ref={main}>
      <title>Study destinations — DreamScape Overseas Education</title>
      <meta name="description" content="Compare studying in the UK, USA, Canada, Australia and Germany: tuition, living costs, post-study work rights, intakes, entry requirements and scholarships." />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumb>Study destinations</Breadcrumb>
          <h1 className="h1">Choose your <em>study country.</em></h1>
          <p className="lead">Costs, work rights and requirements — compared at a glance.</p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap" ref={picker}>
          <CountryPicker active={active} onPick={(k) => navigate(`#${k}`, { replace: true, state: { keepScroll: true } })} />
          <CountryPanel country={active} />
        </div>
      </section>

      <section className="section white" id="compare">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="eyebrow">Side by side</span><h2 className="h2 mt-16">Compare countries.</h2></div>
            <p className="small muted">Click a heading to sort · costs in ₹ at indicative rates</p>
          </div>
          <CompareTable />
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="cta-band">
            <div style={{ position: 'relative', zIndex: 1 }}><span className="eyebrow">Still deciding?</span><h2 className="h2 mt-16">Let a counsellor compare countries for your profile.</h2></div>
            <div className="opts">
              <EnquireButton className="cta-opt" topic="Country comparison"><Icon name="compare_arrows" /><div><b>Get a personalised comparison</b><span>Free · 45 minutes</span></div><Icon name="arrow_forward" className="go" /></EnquireButton>
              <Link className="cta-opt" to="/journey#eligibility"><Icon name="fact_check" /><div><b>Check your eligibility</b><span>Instant estimate · 2 minutes</span></div><Icon name="arrow_forward" className="go" /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
