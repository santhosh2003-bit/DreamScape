import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import Brand from '../components/Brand';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import { Badge, Bar } from '../components/ui';
import { LEAD_SOURCES, LEAD_STAGES, SEED_LEADS, STAGE_BADGE, TODAYS_SESSIONS } from '../data/crm';
import { COUNSELLORS, COUNTRIES } from '../data/site';
import { addDays, countryName, fmtDate, fmtDateTime, initials, isoDate } from '../lib/format';
import { gsap, motion, useGSAP } from '../lib/motion';
import { useStoredState } from '../lib/useStoredState';
import { isName, isPhone, validateForm } from '../lib/validate';

const OWNERS = COUNSELLORS.map((c) => c.name);
const stageIndex = (s) => LEAD_STAGES.indexOf(s);
const isDue = (l) => l.fu && l.fu <= addDays(0) && !['Enrolled', 'Lost'].includes(l.stage);
const Options = ({ list }) => list.map((o) => <option key={o}>{o}</option>);

const NAV = [
  ['dashboard', 'space_dashboard', 'Dashboard'], ['leads', 'group', 'Leads'], ['followups', 'notifications_active', 'Follow-ups'],
  ['appointments', 'event', 'Appointments'], ['sources', 'insights', 'Reports'],
];

/** Website enquiries + leads added here + sample leads, with the counsellor's changes applied on top. */
function useCrmLeads() {
  const { leads: web } = useSite();
  const [changes, setChanges] = useStoredState('ds-crm', {});
  const [added, setAdded] = useStoredState('ds-crm-added', []);
  const website = web.map((l) => ({ owner: 'Unassigned', fu: addDays(0), ...l, date: isoDate(l.date ? new Date(l.date) : new Date()) }));
  const leads = [...website, ...added, ...SEED_LEADS].map((l) => ({ ...l, ...changes[l.ref] }));

  const patch = (ref, p) => setChanges((all) => ({ ...all, [ref]: { ...all[ref], ...p } }));
  const addNote = (lead, text, extra) => patch(lead.ref, { ...extra, notes: [...(lead.notes || []), { t: text, at: new Date().toISOString() }] });
  const addLead = (data) => {
    const lead = { ...data, ref: 'DS-' + Math.random().toString(36).slice(2, 7).toUpperCase(), stage: 'New', fu: addDays(1), date: addDays(0), intake: 'Sep 2027' };
    setAdded((list) => [lead, ...list]);
    return lead;
  };
  return { leads, patch, addNote, addLead };
}

function Sidebar({ open, onNavigate, counts }) {
  const [active, setActive] = useState('dashboard');
  return (
    <aside className={`crm-side ${open ? 'open' : ''}`} aria-label="CRM navigation">
      <div><Brand sub="Counsellor CRM" className="light" /></div>
      <nav className="crm-nav">
        {NAV.map(([id, icon, label]) => (
          <a key={id} href={`#${id}`} className={id === active ? 'active' : ''} onClick={() => { setActive(id); onNavigate(); }}>
            <Icon name={icon} />{label}{counts[id] !== undefined && <span className="count">{counts[id]}</span>}
          </a>
        ))}
      </nav>
      <div className="crm-user"><span className="avatar sm">KM</span><div><b>Kavya Menon</b><small>Head Counsellor · Bengaluru</small></div></div>
    </aside>
  );
}

function FollowUpDate({ date }) {
  if (!date) return <span className="muted">—</span>;
  if (date < addDays(0)) return <b style={{ color: 'var(--red)' }}>Overdue · {fmtDate(date)}</b>;
  return date === addDays(0) ? <b>Today</b> : fmtDate(date);
}

function LeadsTable({ leads, onOpen }) {
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState('');
  const [source, setSource] = useState('');
  const q = query.trim().toLowerCase();
  const rows = leads.filter((l) =>
    (!q || `${l.name} ${l.phone} ${l.ref} ${l.email}`.toLowerCase().includes(q)) && (!stage || l.stage === stage) && (!source || l.source === source));
  return (
    <section className="card" id="leads" aria-labelledby="leads-h" style={{ padding: 22 }}>
      <div className="card-head">
        <h2 className="h3" id="leads-h">Leads</h2>
        <div className="crm-tools">
          <input className="input" type="search" placeholder="Search name, phone or ref" aria-label="Search leads" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="select" aria-label="Filter by stage" value={stage} onChange={(e) => setStage(e.target.value)}><option value="">All stages</option><Options list={LEAD_STAGES} /></select>
          <select className="select" aria-label="Filter by source" value={source} onChange={(e) => setSource(e.target.value)}><option value="">All sources</option><Options list={LEAD_SOURCES} /></select>
        </div>
      </div>
      <div className="table-wrap" style={{ borderRadius: 14 }}>
        <table className="table" style={{ minWidth: 820 }}>
          <thead><tr><th>Lead</th><th>Interest</th><th>Source</th><th>Stage</th><th>Counsellor</th><th>Next follow-up</th></tr></thead>
          <tbody>
            {rows.map((l) => (
              <tr
                key={l.ref} className="clickable" tabIndex={0} onClick={() => onOpen(l.ref)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(l.ref); } }}
              >
                <td><b>{l.name}</b><small>{l.phone} · {l.ref}</small></td>
                <td>{countryName(l.country)}<small>{l.level || '—'} · {l.intake}</small></td>
                <td>{l.source}</td>
                <td><span className={`badge ${STAGE_BADGE[l.stage] ?? ''}`}>{l.stage}</span></td>
                <td>{l.owner === 'Unassigned' ? <Badge tone="gold">Unassigned</Badge> : l.owner}</td>
                <td><FollowUpDate date={l.fu} /></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="muted" style={{ textAlign: 'center', padding: 32 }}>No leads match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="small muted mt-16">Showing {rows.length} of {leads.length} leads · website enquiries appear here automatically.</p>
    </section>
  );
}

function BarRows({ rows, max }) {
  return rows.map(([label, value]) => (
    <div key={label} className="src-row"><span>{label}</span><Bar className="navy" pct={(value / Math.max(1, max)) * 100} /><b>{value}</b></div>
  ));
}

function Reports({ leads }) {
  const sources = LEAD_SOURCES.map((s) => [s, leads.filter((l) => l.source === s).length]);
  const active = leads.filter((l) => l.stage !== 'Lost');
  const from = (stage) => active.filter((l) => stageIndex(l.stage) >= stageIndex(stage)).length;
  const pipeline = [['All leads', active.length], ['Counselled', from('Counselling done')], ['Applied', from('Applied')], ['Offers', from('Offer received')], ['Enrolled', from('Enrolled')]];
  return (
    <section className="card" id="sources" aria-labelledby="src-h" style={{ padding: 22 }}>
      <h2 className="h3" id="src-h">Lead sources</h2>
      <div className="mt-16"><BarRows rows={sources} max={Math.max(...sources.map((s) => s[1]))} /></div>
      <h3 className="h4 mt-24">Pipeline</h3>
      <div className="mt-16"><BarRows rows={pipeline} max={active.length} /></div>
    </section>
  );
}

function LeadDrawer({ lead, open, onClose, onPatch, onNote }) {
  const { toast } = useSite();
  const closeButton = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const timer = setTimeout(() => closeButton.current?.focus(), 50);
    return () => { window.removeEventListener('keydown', onKey); clearTimeout(timer); };
  }, [open]);

  const addNote = (e) => {
    e.preventDefault();
    const input = e.currentTarget.elements.note;
    if (!input.value.trim()) return;
    onNote(lead, input.value.trim());
    input.value = '';
  };
  const logCall = () => {
    onNote(lead, 'Call logged — follow up in 2 days', { stage: lead.stage === 'New' ? 'Contacted' : lead.stage, fu: addDays(2) });
    toast('Call logged.', 'call');
  };

  return (
    <>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-label="Lead details">
        {lead && (
          <>
            <div className="drawer-head">
              <div>
                <span className="tiny muted">{lead.ref} · {lead.source} · added {fmtDate(lead.date)}</span>
                <h2 className="h3">{lead.name}</h2>
                <span className="small muted">{countryName(lead.country)} · {lead.level || '—'} · {lead.intake}</span>
              </div>
              <button type="button" className="icon-btn" aria-label="Close" ref={closeButton} onClick={onClose}><Icon name="close" /></button>
            </div>
            <div className="drawer-body">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <a className="btn btn-outline btn-sm" href={`tel:${(lead.phone || '').replace(/\s/g, '')}`}><Icon name="call" />Call</a>
                <a className="btn btn-outline btn-sm" href={`mailto:${lead.email || ''}`}><Icon name="mail" />Email</a>
                <button type="button" className="btn btn-green btn-sm" onClick={logCall}><Icon name="check" />Log call</button>
              </div>
              <div className="kv-grid">
                {[['Mobile', lead.phone], ['Email', lead.email], ['English test', lead.english], ['Session type', lead.mode], ['Office', lead.branch], ['Enquiry', lead.topic]].map(([k, v]) => (
                  <div key={k}><span>{k}</span>{v || '—'}</div>
                ))}
              </div>
              <div className="form-grid">
                <label className="field"><span>Stage</span>
                  <select className="select" value={lead.stage} onChange={(e) => { onPatch(lead.ref, { stage: e.target.value }); toast(`Stage updated to “${e.target.value}”.`); }}><Options list={LEAD_STAGES} /></select>
                </label>
                <label className="field"><span>Counsellor</span>
                  <select className="select" value={lead.owner} onChange={(e) => { onPatch(lead.ref, { owner: e.target.value }); toast(`Assigned to ${e.target.value}.`, 'person'); }}><Options list={['Unassigned', ...OWNERS]} /></select>
                </label>
                <label className="field full"><span>Next follow-up</span><input className="input" type="date" value={lead.fu || ''} onChange={(e) => onPatch(lead.ref, { fu: e.target.value })} /></label>
              </div>
              <div>
                <h3 className="h4">Notes</h3>
                <form className="mt-8" style={{ display: 'flex', gap: 8 }} onSubmit={addNote}><input className="input" name="note" placeholder="Add a note…" aria-label="Add a note" /><button className="btn btn-navy" style={{ height: 48 }}>Add</button></form>
                <div className="stack-sm mt-16">
                  {(lead.notes || []).toReversed().map((n) => <div key={n.at} className="note-item">{n.t}<small>{fmtDateTime(n.at)}</small></div>)}
                  {!lead.notes?.length && <p className="small muted">No notes yet.</p>}
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

function AddLeadModal({ open, onClose, onAdd }) {
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateForm(form, { name: isName, phone: isPhone })) return;
    onAdd(Object.fromEntries(new FormData(form)));
    form.reset();
  };
  return (
    <Modal id="add-lead" size="narrow" open={open} onClose={onClose} labelledBy="al-title">
      <h2 className="h3" id="al-title" style={{ fontSize: 26 }}>Add a lead</h2>
      <form className="form-grid mt-24" noValidate onSubmit={submit}>
        <label className="field"><span>Full name *</span><input className="input" name="name" /></label>
        <label className="field"><span>Mobile *</span><input className="input" name="phone" type="tel" /></label>
        <label className="field full"><span>Email</span><input className="input" name="email" type="email" /></label>
        <label className="field"><span>Country</span><select className="select" name="country">{Object.entries(COUNTRIES).map(([k, c]) => <option key={k} value={k}>{c.name}</option>)}</select></label>
        <label className="field"><span>Level</span><select className="select" name="level"><Options list={["Master's", "Bachelor's", 'PG Diploma', 'MBA']} /></select></label>
        <label className="field"><span>Source</span><select className="select" name="source"><Options list={['Walk-in', 'Event', 'Referral', 'Instagram', 'Website']} /></select></label>
        <label className="field"><span>Assign to</span><select className="select" name="owner"><Options list={OWNERS} /></select></label>
        <button className="btn btn-navy btn-block full">Save lead</button>
      </form>
    </Modal>
  );
}

const Kpi = ({ icon, label, value, note, tone }) => (
  <div className="card kpi"><span><Icon name={icon} />{label}</span><div className="num">{value}</div><small className={tone}>{note}</small></div>
);

export default function Crm() {
  const { toast } = useSite();
  const { leads, patch, addNote, addLead } = useCrmLeads();
  const [menuOpen, setMenuOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [drawer, setDrawer] = useState({ ref: null, open: false });
  const page = useRef(null);

  useGSAP(() => {
    if (motion) gsap.from('.kpi, .crm-grid > *', { y: 18, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
  }, { scope: page });

  const due = leads.filter(isDue).sort((a, b) => a.fu.localeCompare(b.fu));
  const inStage = (...stages) => leads.filter((l) => stages.includes(l.stage)).length;

  const completeFollowUp = (lead) => {
    addNote(lead, 'Follow-up call completed', { fu: addDays(3), stage: lead.stage === 'New' ? 'Contacted' : lead.stage });
    toast(`Follow-up logged for ${lead.name}. Next one in 3 days.`, 'task_alt');
  };

  return (
    <>
      <title>Counsellor CRM — DreamScape Overseas Education</title>
      <meta name="robots" content="noindex" />
      <div className="crm" ref={page}>
        <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} counts={{ leads: inStage('New'), followups: due.length }} />
        <div>
          <header className="crm-head">
            <div className="l">
              <button type="button" className="icon-btn crm-menu" aria-label="Open navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}><Icon name="menu" /></button>
              <div>
                <h1 className="h3">Good morning, Kavya</h1>
                <p className="small muted">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
            </div>
            <div className="acts">
              <Link className="btn btn-outline btn-sm" to="/"><Icon name="public" />Public website</Link>
              <button type="button" className="btn btn-navy btn-sm" onClick={() => setAdding(true)}><Icon name="person_add" />Add lead</button>
            </div>
          </header>

          <main className="crm-body" id="dashboard">
            <div className="kpis">
              <Kpi icon="person_add" label="New leads" value={leads.filter((l) => l.date >= addDays(-7)).length} note="this week" tone="up" />
              <Kpi icon="notifications_active" label="Follow-ups due" value={due.length} note="today" tone="warn" />
              {/* Sample totals plus the leads listed below */}
              <Kpi icon="event" label="Sessions booked" value={14 + inStage('Counselling done')} note="this week" />
              <Kpi icon="description" label="Applications" value={86 + inStage('Applied', 'Offer received', 'Visa filed')} note="in progress" />
              <Kpi icon="verified" label="Visas approved" value={214 + inStage('Enrolled')} note="Sep 2026 cycle" tone="up" />
            </div>

            <div className="crm-grid">
              <LeadsTable leads={leads} onOpen={(ref) => setDrawer({ ref, open: true })} />
              <div style={{ display: 'grid', gap: 20 }}>
                <section className="card" id="followups" aria-labelledby="fu-h" style={{ padding: 22 }}>
                  <div className="card-head" style={{ marginBottom: 6 }}><h2 className="h3" id="fu-h">Follow-ups due</h2><Badge tone="red">{due.length}</Badge></div>
                  <div>
                    {due.map((l) => (
                      <div key={l.ref} className="followup">
                        <span className="avatar sm">{initials(l.name)}</span>
                        <div><b>{l.name}</b><small>{l.stage} · {l.fu < addDays(0) ? 'overdue' : 'due today'} · {l.owner}</small></div>
                        <button type="button" className="btn btn-outline btn-xs" onClick={() => completeFollowUp(l)}>Done</button>
                      </div>
                    ))}
                    {due.length === 0 && <p className="small muted">All caught up — no follow-ups due.</p>}
                  </div>
                </section>
                <section className="card" id="appointments" aria-labelledby="ap-h" style={{ padding: 22 }}>
                  <h2 className="h3" id="ap-h">Today's sessions</h2>
                  <div className="mt-8">
                    {TODAYS_SESSIONS.map(([time, name, detail]) => (
                      <div key={time} className="followup"><Badge tone="blue" style={{ minWidth: 58, justifyContent: 'center' }}>{time}</Badge><div><b>{name}</b><small>{detail}</small></div></div>
                    ))}
                  </div>
                </section>
                <Reports leads={leads} />
              </div>
            </div>
          </main>
        </div>
      </div>

      <LeadDrawer lead={leads.find((l) => l.ref === drawer.ref)} open={drawer.open} onClose={() => setDrawer((d) => ({ ...d, open: false }))} onPatch={patch} onNote={addNote} />
      <AddLeadModal
        open={adding} onClose={() => setAdding(false)}
        onAdd={(data) => {
          const lead = addLead(data);
          setAdding(false);
          toast(`${lead.name} added and assigned to ${lead.owner}.`, 'person_add');
        }}
      />
    </>
  );
}
