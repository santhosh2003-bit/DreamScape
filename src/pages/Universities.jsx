import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import EnquireButton from '../components/EnquireButton';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import { Badge, Breadcrumb, Mono } from '../components/ui';
import { COUNTRIES, COURSES, PSW_SHORT } from '../data/site';
import { lakh, money, toINR } from '../lib/format';
import { gsap, motion, useFlipList, useGSAP, useReveal } from '../lib/motion';
import { useStoredState } from '../lib/useStoredState';

const LEVELS = { PG: "Master's", UG: "Bachelor's", Diploma: 'PG Diploma' };
const FIELDS = ['Computer Science & IT', 'Data & Analytics', 'Business & Finance', 'Engineering'];
const MAX_BUDGET = 6000000;
const NO_FILTERS = { countries: [], level: '', field: '', budget: MAX_BUDGET, ielts: '', sch: false, saved: false, q: '' };
const feeINR = (c) => toINR(c.fee, COUNTRIES[c.country].cur);
const SORTS = {
  rel: null,
  'fee-asc': (a, b) => feeINR(a) - feeINR(b),
  'fee-desc': (a, b) => feeINR(b) - feeINR(a),
  name: (a, b) => a.uni.localeCompare(b.uni),
};

const filtersFromUrl = (p) => ({
  ...NO_FILTERS,
  countries: COUNTRIES[p.get('country')] ? [p.get('country')] : [],
  level: LEVELS[p.get('level')] ? p.get('level') : '',
  field: FIELDS.includes(p.get('field')) ? p.get('field') : '',
  budget: Number(p.get('budget')) || MAX_BUDGET,
  q: p.get('q') || '',
});

function findCourses(f, saved, sort) {
  const q = f.q.trim().toLowerCase();
  const list = COURSES.filter((c) =>
    (!f.countries.length || f.countries.includes(c.country)) &&
    (!f.level || c.level === f.level) &&
    (!f.field || c.field === f.field) &&
    (f.budget >= MAX_BUDGET || feeINR(c) <= f.budget) &&
    (!f.sch || c.sch) &&
    (!f.saved || saved.includes(c.id)) &&
    (!q || `${c.course} ${c.uni} ${c.field}`.toLowerCase().includes(q)));
  return SORTS[sort] ? list.sort(SORTS[sort]) : list;
}

function Filters({ filters, onChange, onReset }) {
  const check = (name) => ({ type: 'checkbox', checked: filters[name], onChange: (e) => onChange({ [name]: e.target.checked }) });
  const toggleCountry = (k) =>
    onChange({ countries: filters.countries.includes(k) ? filters.countries.filter((x) => x !== k) : [...filters.countries, k] });
  return (
    <form className="card filters" aria-label="Filters" onSubmit={(e) => e.preventDefault()}>
      <div className="grp">
        <h4>Country</h4>
        {Object.entries(COUNTRIES).map(([k, c]) => (
          <label key={k} className="check"><input type="checkbox" checked={filters.countries.includes(k)} onChange={() => toggleCountry(k)} /><span>{c.name}</span></label>
        ))}
      </div>
      <div className="grp">
        <h4>Study level</h4>
        <select className="select" aria-label="Study level" value={filters.level} onChange={(e) => onChange({ level: e.target.value })}>
          <option value="">Any level</option>
          {Object.entries(LEVELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </div>
      <div className="grp">
        <h4>Subject area</h4>
        <select className="select" aria-label="Subject area" value={filters.field} onChange={(e) => onChange({ field: e.target.value })}>
          <option value="">All subjects</option>
          {FIELDS.map((f) => <option key={f}>{f}</option>)}
        </select>
      </div>
      <div className="grp">
        <h4>Max tuition / year</h4>
        <input className="range" type="range" min="0" max={MAX_BUDGET} step="250000" aria-label="Maximum tuition per year" value={filters.budget} onChange={(e) => onChange({ budget: +e.target.value })} />
        <div className="range-val"><span>₹0</span><b>{filters.budget >= MAX_BUDGET ? 'Any' : `Up to ${lakh(filters.budget)}`}</b></div>
      </div>
      <div className="grp">
        <h4>My IELTS score</h4>
        <select className="select" aria-label="My IELTS score" value={filters.ielts} onChange={(e) => onChange({ ielts: e.target.value })}>
          <option value="">Not taken yet</option>
          {['6.0', '6.5', '7.0', '7.5'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="grp">
        <label className="check"><input {...check('sch')} /><span>Scholarships available</span></label>
        <label className="check"><input {...check('saved')} /><span>Show my shortlist only</span></label>
      </div>
      <button className="btn btn-outline btn-sm btn-block mt-24" type="button" onClick={onReset}>Reset filters</button>
    </form>
  );
}

function CourseCard({ course: c, ielts, saved, onSave, comparing, onCompare }) {
  const country = COUNTRIES[c.country];
  return (
    <article className="card course-card" data-flip-id={c.id}>
      <div className="ph"><Mono uni={c.uni} /></div>
      <div>
        <div className="uni"><Icon name="account_balance" style={{ fontSize: 16 }} />{c.uni} · {country.name}</div>
        <h3 className="h3">{c.course}</h3>
        <div className="kv">
          <span><Icon name="school" /><b>{LEVELS[c.level]}</b></span>
          <span><Icon name="timelapse" />{c.dur}</span>
          <span><Icon name="payments" /><b>{c.fee === 0 ? 'No tuition (semester fee only)' : `${money(c.fee, country.cur)} / yr`}</b>{c.fee > 0 && ` ≈ ${lakh(feeINR(c))}`}</span>
          <span><Icon name="event" />{c.intakes}</span>
          <span><Icon name="translate" />IELTS {c.ielts.toFixed(1)}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          {c.sch && <Badge tone="blue" icon="workspace_premium">Scholarships available</Badge>}
          {ielts > 0 && (ielts >= c.ielts ? <Badge tone="green" icon="check">Meets IELTS</Badge> : <Badge tone="gold">Needs IELTS {c.ielts.toFixed(1)}</Badge>)}
        </div>
      </div>
      <div className="acts">
        <div className="row">
          <label className="cmp-check"><input type="checkbox" checked={comparing} onChange={() => onCompare(c.id)} />Compare</label>
          <button type="button" className={`icon-btn ${saved ? 'on' : ''}`} aria-pressed={saved} aria-label={`Add ${c.course} to shortlist`} onClick={(e) => onSave(c.id, e.currentTarget)}>
            <Icon name="favorite" className={saved ? 'fill' : ''} />
          </button>
        </div>
        <EnquireButton className="btn btn-navy btn-sm" country={c.country} topic={`Apply: ${c.course} — ${c.uni}`} title="Apply with a counsellor">Apply with counsellor</EnquireButton>
      </div>
    </article>
  );
}

const COMPARE_ROWS = [
  ['Course', (c) => <b>{c.course}</b>],
  ['Country', (c) => COUNTRIES[c.country].name],
  ['Level', (c) => LEVELS[c.level]],
  ['Duration', (c) => c.dur],
  ['Tuition / yr', (c) => money(c.fee, COUNTRIES[c.country].cur)],
  ['Approx. in ₹', (c) => (c.fee ? lakh(feeINR(c)) : '—')],
  ['Intakes', (c) => c.intakes],
  ['IELTS', (c) => c.ielts.toFixed(1)],
  ['Scholarships', (c) => (c.sch ? <Badge tone="green">Available</Badge> : <Badge>Limited</Badge>)],
  ['Post-study work', (c) => PSW_SHORT[c.country]],
];

function CompareModal({ open, onClose, courses }) {
  return (
    <Modal id="compare-modal" size="wide" open={open} onClose={onClose} labelledBy="cmp-title">
      <span className="eyebrow">Course comparison</span>
      <h2 className="h3 mt-16" id="cmp-title" style={{ fontSize: 28 }}>Compare your options</h2>
      <div className="table-wrap mt-24">
        <table className="table cmp-table">
          <thead><tr><th />{courses.map((c) => <th key={c.id} style={{ whiteSpace: 'normal' }}>{c.uni}</th>)}</tr></thead>
          <tbody>{COMPARE_ROWS.map(([label, cell]) => <tr key={label}><td>{label}</td>{courses.map((c) => <td key={c.id}>{cell(c)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="mt-24" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <EnquireButton className="btn btn-primary" topic="Help choosing between shortlisted courses">Discuss with a counsellor</EnquireButton>
        <button type="button" className="btn btn-outline" onClick={onClose}>Close</button>
      </div>
    </Modal>
  );
}

function CourseFinder() {
  const { toast } = useSite();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(() => filtersFromUrl(params));
  const [sort, setSort] = useState('rel');
  const [saved, setSaved] = useStoredState('ds-shortlist', []);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [list, capture] = useFlipList();
  const main = useReveal();

  const results = findCourses(filters, saved, sort);
  const compared = compareIds.map((id) => COURSES.find((c) => c.id === id));

  useGSAP(() => {
    if (motion) gsap.from('.course-card', { y: 20, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
  }, { scope: main });

  const change = (patch) => { capture(); setFilters((f) => ({ ...f, ...patch })); };
  const reset = () => { change(NO_FILTERS); setParams({}, { replace: true, state: { keepScroll: true } }); };
  const toggleSaved = (id, button) => {
    const on = !saved.includes(id);
    if (filters.saved) capture();
    setSaved(on ? [...saved, id] : saved.filter((x) => x !== id));
    if (motion) gsap.fromTo(button, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    toast(on ? 'Added to your shortlist.' : 'Removed from your shortlist.', on ? 'favorite' : 'heart_broken');
  };
  const toggleCompare = (id) => {
    if (compareIds.includes(id)) setCompareIds(compareIds.filter((x) => x !== id));
    else if (compareIds.length >= 3) toast('You can compare up to 3 courses.', 'info');
    else setCompareIds([...compareIds, id]);
  };

  return (
    <>
      <main ref={main}>
        <title>Universities &amp; courses — DreamScape Overseas Education</title>
        <meta name="description" content="Search Master's, Bachelor's and PG Diploma courses by country, subject, budget and English score. Shortlist, compare and apply with a counsellor." />
        <section className="page-hero">
          <div className="wrap">
            <Breadcrumb>Universities &amp; courses</Breadcrumb>
            <div className="row">
              <div>
                <h1 className="h1">Find courses that <em>fit your profile.</em></h1>
                <p className="lead">Filter by country, budget and English score. Shortlist, compare, apply.</p>
              </div>
              <div className="hero-stats">
                <div><b>{COURSES.length}</b><span>courses listed</span></div>
                <div><b>{saved.length}</b><span>in your shortlist</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section tight">
          <div className="wrap finder">
            <Filters filters={filters} onChange={change} onReset={reset} />
            <div>
              <div className="results-head">
                <p><b>{results.length}</b> <span className="muted">courses match</span></p>
                <div className="tools">
                  <input className="input" type="search" placeholder="Search course or university" aria-label="Search courses" value={filters.q} onChange={(e) => change({ q: e.target.value })} />
                  <select className="select" aria-label="Sort by" value={sort} onChange={(e) => { capture(); setSort(e.target.value); }}>
                    <option value="rel">Recommended</option><option value="fee-asc">Tuition: low to high</option>
                    <option value="fee-desc">Tuition: high to low</option><option value="name">University A–Z</option>
                  </select>
                </div>
              </div>
              <div className="course-list" ref={list}>
                {results.map((c) => (
                  <CourseCard
                    key={c.id} course={c} ielts={parseFloat(filters.ielts) || 0}
                    saved={saved.includes(c.id)} onSave={toggleSaved} comparing={compareIds.includes(c.id)} onCompare={toggleCompare}
                  />
                ))}
              </div>
              {results.length === 0 && (
                <div className="empty card">
                  <Icon name="search_off" />
                  <h3 className="h3 mt-16">No courses match these filters</h3>
                  <p className="mt-8">Try widening your budget or subject — or ask a counsellor to search our full database.</p>
                  <EnquireButton className="btn btn-navy btn-sm mt-24" topic="Course search help">Ask a counsellor</EnquireButton>
                </div>
              )}
              <div className="card card-gold mt-24" style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
                <div className="icon-tile" style={{ background: '#fff' }}><Icon name="database" /></div>
                <div style={{ flex: 1, minWidth: 220 }}><h3 className="h4">650+ universities in our full database</h3><p className="small muted">Get a shortlist built for your profile.</p></div>
                <EnquireButton className="btn btn-navy btn-sm" topic="Personalised shortlist">Get my personalised shortlist</EnquireButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className={`compare-bar ${compared.length ? 'show' : ''}`} aria-live="polite">
        <b><span>{compared.length}</span>/3 selected</b>
        <div className="slots">{compared.map((c) => <span key={c.id}>{c.course}</span>)}</div>
        <button type="button" className="btn btn-primary btn-sm" disabled={compared.length < 2} onClick={() => setCompareOpen(true)}>Compare</button>
        <button type="button" className="icon-btn" style={{ background: 'transparent', borderColor: 'rgba(255,255,255,.25)', color: '#fff' }} aria-label="Clear comparison" onClick={() => setCompareIds([])}><Icon name="close" /></button>
      </div>
      <CompareModal open={compareOpen} onClose={() => setCompareOpen(false)} courses={compared} />
    </>
  );
}

/** Remounts when a link with different search parameters is followed, so the filters match the URL. */
export default function Universities() {
  const [params] = useSearchParams();
  return <CourseFinder key={params.toString()} />;
}
