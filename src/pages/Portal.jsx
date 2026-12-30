import { useEffect, useRef, useState } from 'react';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import { Badge, Bar, Mono, Ring } from '../components/ui';
import { APPLICATION_STEPS as STEPS, INITIAL_APPS, INITIAL_DOCS, INITIAL_MESSAGES, INITIAL_TASKS } from '../data/portal';
import { CONTACT } from '../data/site';
import { fmtDateTime } from '../lib/format';
import { useReveal } from '../lib/motion';
import { useStoredState } from '../lib/useStoredState';

const isAccepted = (a) => a.stage >= 3;
const isVerified = (d) => d.s === 'ok';

/** Runs callbacks later and cancels them if the page is left. */
function useTimeouts() {
  const ids = useRef([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return (fn, ms) => ids.current.push(setTimeout(fn, ms));
}

/** Six slots on the next working days. */
function nextSlots() {
  const slots = [];
  for (let d = 1; slots.length < 6; d++) {
    const day = new Date();
    day.setDate(day.getDate() + d);
    if (day.getDay() === 0) continue;
    const label = day.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    slots.push(`${label} · 11:00`, `${label} · 16:30`);
  }
  return slots;
}

function visaSteps(apps, docs) {
  const has = (name) => docs.some((d) => d.n.startsWith(name) && isVerified(d));
  const accepted = apps.some(isAccepted);
  return [
    ['APS certificate', 'Verified', has('APS')],
    ['University offer accepted', accepted ? 'Done' : 'Choose between your offers', accepted],
    ['Blocked account', '€11,904 confirmation from the bank', has('Blocked')],
    ['Health insurance', 'Certificate for the visa file', has('Health')],
    ['Embassy appointment', 'Book after all documents are verified', false],
    ['Visa decision', 'Usually 6 – 12 weeks', false],
    ['Enrolment', 'Winter semester · October 2027', false],
  ];
}

function overallProgress(apps, docs, tasks) {
  const stage = Math.max(...apps.map((a) => (a.declined ? 0 : a.stage))) / 5;
  return Math.round(stage * 40 + (docs.filter(isVerified).length / docs.length) * 40 + (tasks.filter((t) => t.done).length / tasks.length) * 20);
}

function StageBadge({ app }) {
  if (app.declined) return <Badge>Declined</Badge>;
  if (isAccepted(app)) return <Badge tone="green" icon="check">Accepted</Badge>;
  return [<Badge>Applied</Badge>, <Badge tone="gold">Under review</Badge>, <Badge tone="green">Offer received</Badge>][app.stage];
}

function Applications({ apps, offers, onAccept }) {
  const canAccept = !apps.some(isAccepted);
  return (
    <section className="card" aria-labelledby="apps-h" data-reveal>
      <div className="card-head"><h2 className="h3" id="apps-h">My applications</h2><Badge>{apps.length} applications · {offers} offer{offers !== 1 && 's'}</Badge></div>
      <div>
        {apps.map((a) => (
          <div key={a.id} className="app-row">
            <div className="logo"><Mono uni={a.uni} /></div>
            <div>
              <b>{a.course}</b><small>{a.uni} · {a.declined ? 'Offer declined' : a.note}</small>
              <div className="tracker" role="img" aria-label={`Stage ${a.stage + 1} of 6: ${STEPS[a.stage]}`}>
                {STEPS.map((s, i) => <i key={s} className={a.declined ? '' : i < a.stage ? 'on' : i === a.stage ? 'now' : ''} />)}
              </div>
            </div>
            <div style={{ display: 'grid', gap: 8, justifyItems: 'end' }}>
              <StageBadge app={a} />
              {a.stage === 2 && !a.declined && canAccept && <button type="button" className="btn btn-navy btn-xs" onClick={() => onAccept(a)}>Accept offer</button>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const DOC_BADGE = {
  ok: <Badge tone="green" icon="check">Verified</Badge>,
  review: <Badge tone="gold">Under review</Badge>,
  missing: <Badge tone="red">Required</Badge>,
};

function Documents({ docs, onUpload }) {
  const input = useRef(null);
  const target = useRef(null);
  return (
    <section className="card" aria-labelledby="docs-h" data-reveal>
      <div className="card-head"><h2 className="h3" id="docs-h">Documents</h2><Badge tone="green">{docs.filter(isVerified).length} / {docs.length} verified</Badge></div>
      <div>
        {docs.map((d) => (
          <div key={d.n} className="doc-row">
            <span className="l"><Icon name={isVerified(d) ? 'task' : 'draft'} />{d.n}</span>
            <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {DOC_BADGE[d.s]}
              {d.s === 'missing' && (
                <button type="button" className="btn btn-outline btn-xs" onClick={() => { target.current = d.n; input.current.click(); }}>
                  <Icon name="upload" style={{ fontSize: 16 }} />Upload
                </button>
              )}
            </span>
          </div>
        ))}
      </div>
      <input
        ref={input} type="file" id="doc-file" accept=".pdf,.jpg,.jpeg,.png" hidden
        onChange={(e) => {
          const file = e.target.files[0];
          e.target.value = '';
          if (file && target.current) onUpload(target.current, file.name);
        }}
      />
      <p className="disclaimer"><Icon name="lock" />Files are encrypted and visible only to you and your counsellor.</p>
    </section>
  );
}

function Tasks({ tasks, onToggle }) {
  return (
    <section className="card" aria-labelledby="tasks-h" data-reveal>
      <div className="card-head"><h2 className="h3" id="tasks-h">My tasks</h2><Badge tone="gold">{tasks.filter((t) => !t.done).length} open</Badge></div>
      <div>
        {tasks.map((t) => (
          <label key={t.t} className={`task ${t.done ? 'done' : ''}`}>
            <input type="checkbox" checked={t.done} onChange={() => onToggle(t.t)} />
            <span><b>{t.t}</b><small>Due {t.due}</small></span>
            {t.done ? <Badge tone="green">Done</Badge> : <Badge>Open</Badge>}
          </label>
        ))}
      </div>
    </section>
  );
}

function Counsellor({ onBook }) {
  const [slots] = useState(nextSlots);
  const [pick, setPick] = useState('');
  return (
    <section className="card" aria-labelledby="couns-h" data-reveal>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <span className="avatar lg">EL</span>
        <div>
          <span className="tiny muted" style={{ fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>Your counsellor</span>
          <h2 className="h3" id="couns-h">Elena Lindqvist</h2>
          <span className="small muted">Germany &amp; Europe Desk · 7 yrs</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
        <a className="btn btn-outline btn-sm" href={`tel:${CONTACT.tel}`}><Icon name="call" />Call</a>
        <a className="btn btn-outline btn-sm" href="#messages"><Icon name="chat" />Message</a>
      </div>
      <h3 className="h4 mt-24">Book a session</h3>
      <div className="slots" role="group" aria-label="Available slots">
        {slots.map((s) => <button key={s} type="button" className="slot" aria-pressed={s === pick} onClick={() => setPick(s)}>{s}</button>)}
      </div>
      <button type="button" className="btn btn-navy btn-block mt-16" disabled={!pick} onClick={() => onBook(pick)}>Confirm booking</button>
    </section>
  );
}

function Messages() {
  const [messages, setMessages] = useStoredState('ds-p-msgs', INITIAL_MESSAGES);
  const list = useRef(null);
  const later = useTimeouts();
  useEffect(() => { list.current.scrollTop = list.current.scrollHeight; }, [messages]);

  const send = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const text = form.elements.m.value.trim();
    if (!text) return;
    const add = (me, t) => setMessages((m) => [...m, { me, t, at: fmtDateTime(new Date()) }]);
    add(true, text);
    form.reset();
    later(() => add(false, "Thanks Aarav — noted. I'll get back to you today."), 1400);
  };
  return (
    <section className="card" id="messages" aria-labelledby="msg-h" data-reveal>
      <h2 className="h3" id="msg-h">Messages</h2>
      <div className="msg-list mt-16" aria-live="polite" ref={list}>
        {messages.map((m, i) => <div key={i} className={`msg ${m.me ? 'me' : 'them'}`}>{m.t}<small>{m.at}</small></div>)}
      </div>
      <form style={{ display: 'flex', gap: 8 }} onSubmit={send}>
        <input className="input" name="m" placeholder="Write to Elena…" aria-label="Message" />
        <button className="btn btn-navy" style={{ width: 50, padding: 0 }} aria-label="Send"><Icon name="send" /></button>
      </form>
    </section>
  );
}

export default function Portal() {
  const { toast } = useSite();
  const [apps, setApps] = useStoredState('ds-p-apps', INITIAL_APPS);
  const [docs, setDocs] = useStoredState('ds-p-docs', INITIAL_DOCS);
  const [tasks, setTasks] = useStoredState('ds-p-tasks', INITIAL_TASKS);
  const [appointment, setAppointment] = useStoredState('ds-p-appt', '');
  const later = useTimeouts();
  const ref = useReveal();

  const acceptOffer = (app) => {
    if (!window.confirm(`Accept your offer from ${app.uni}? Your other offers will be marked as declined.`)) return;
    setApps((list) => list.map((a) => {
      if (a.id === app.id) return { ...a, stage: 3, note: 'Offer accepted · enrolment Oct 2027' };
      return a.stage === 2 ? { ...a, declined: true } : a;
    }));
    setTasks((list) => list.map((t) => (t.t.startsWith('Accept one') ? { ...t, done: true } : t)));
    toast(`Offer from ${app.uni} accepted. Elena has been notified.`, 'celebration');
  };
  const uploadDoc = (name, file) => {
    const update = (patch) => setDocs((list) => list.map((d) => (d.n === name ? { ...d, ...patch } : d)));
    update({ s: 'review', file });
    toast(`${name} uploaded (${file}). Your counsellor will verify it.`, 'cloud_done');
    // Sample behaviour: the document is verified shortly after
    later(() => { update({ s: 'ok' }); toast(`${name} verified by Elena.`, 'verified'); }, 2600);
  };
  const book = (slot) => {
    setAppointment(slot);
    toast(`Session booked: ${slot}. A calendar invite is on its way.`, 'event_available');
  };

  const offers = apps.filter((a) => a.stage >= 2 && !a.declined).length;
  const accepted = apps.find(isAccepted);
  const progress = overallProgress(apps, docs, tasks);
  const steps = visaSteps(apps, docs);
  const currentStep = steps.findIndex((s) => !s[2]);
  const pendingDocs = docs.filter((d) => !isVerified(d)).length;
  const visa = Math.min(100, Math.round((steps.filter((s) => s[2]).length / steps.length) * 100 + (docs.filter(isVerified).length / docs.length) * 30));
  const nextDoc = docs.find((d) => d.s === 'missing');
  const nextTask = tasks.find((t) => !t.done);
  const nextStep = nextDoc ? `upload your ${nextDoc.n.toLowerCase()}` : nextTask ? nextTask.t.toLowerCase() : 'book your embassy appointment';
  const [apptDay, apptTime] = appointment.split(' · ');

  return (
    <main ref={ref}>
      <title>Student Portal — DreamScape Overseas Education</title>
      <meta name="description" content="Track your applications, offers, documents, appointments and visa progress with your DreamScape counsellor." />
      <section className="section tight" style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="portal-top">
            <div className="card welcome" data-reveal>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <Badge tone="gold" icon="school">MSc · Germany · Winter 2027</Badge>
                <span className="small" style={{ color: 'rgba(255,255,255,.6)' }}>Student ID DS-24-0419</span>
              </div>
              <h1 className="h2">Welcome back, Aarav</h1>
              <p className="muted">You have <b style={{ color: '#fff' }}>{accepted ? `accepted ${accepted.uni.replace('University', 'Univ.')}` : `${offers} offers`}</b>. Next step: <b style={{ color: '#fff' }}>{nextStep}</b>.</p>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 8 }}><span>Overall progress</span><span>{progress}%</span></div>
                <Bar pct={progress} />
              </div>
            </div>
            <div className="card kpi-mini" data-reveal>
              <span>Visa readiness</span>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 14 }}>
                <Ring pct={visa} size={96} />
                <p className="small muted" style={{ padding: 0 }}>
                  {pendingDocs ? `${pendingDocs} document${pendingDocs > 1 ? 's' : ''} still needed for your visa file.` : 'All documents verified — ready to book your embassy appointment.'}
                </p>
              </div>
            </div>
            <div className="card kpi-mini" data-reveal>
              <span>Next appointment</span>
              <div className="serif-num" style={{ fontSize: 30 }}>{appointment ? apptDay : 'Not booked'}</div>
              <p>{appointment ? `${apptTime} IST · video call with Elena` : 'Book a session with your counsellor.'}</p>
            </div>
          </div>

          <div className="dash">
            <div className="dash-col">
              <Applications apps={apps} offers={offers} onAccept={acceptOffer} />
              <Documents docs={docs} onUpload={uploadDoc} />
              <Tasks tasks={tasks} onToggle={(name) => setTasks((list) => list.map((t) => (t.t === name ? { ...t, done: !t.done } : t)))} />
            </div>
            <div className="dash-col">
              <Counsellor onBook={book} />
              <Messages />
              <section className="card" aria-labelledby="tl-h" data-reveal>
                <h2 className="h3" id="tl-h">Germany visa timeline</h2>
                <ul className="timeline-v mt-16">
                  {steps.map(([title, detail, done], i) => <li key={title} className={done ? 'done' : i === currentStep ? 'now' : ''}><b>{title}</b><small>{detail}</small></li>)}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
