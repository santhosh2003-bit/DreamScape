import { useState } from 'react';
import { useSite } from '../context/SiteContext';
import EnquireButton from '../components/EnquireButton';
import Icon from '../components/Icon';
import { Badge, Bar, Breadcrumb, CountryFilter } from '../components/ui';
import { STORIES } from '../data/community';
import { EVENTS } from '../data/site';
import { useFlipList, useReveal } from '../lib/motion';
import { isName, isPhone, validateForm } from '../lib/validate';

const RATINGS = [['5 ★', 91], ['4 ★', 6], ['3 ★', 2], ['1–2 ★', 1]];
const REVIEWS = [
  ['MV', 'Meera Venkatesh', 'Parent · Chennai', 'Every cost was explained upfront. They stayed in touch until our daughter enrolled in Melbourne.'],
  ['SN', 'Siddharth Nair', 'MS Computer Science · USA', 'Two mock visa interviews made the real one easy. Clear, honest advice throughout.'],
];

function Stories() {
  const [country, setCountry] = useState('all');
  const [grid, capture] = useFlipList();
  return (
    <section className="section tight">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h2">Recent admissions</h2>
          <CountryFilter value={country} onChange={(c) => { capture(); setCountry(c); }} />
        </div>
        <div className="grid-3" ref={grid}>
          {STORIES.filter((s) => country === 'all' || s.c === country).map((s) => (
            <article key={s.n} className="card result" data-flip-id={s.n}>
              <img src={s.img} alt="" loading="lazy" /><div><b>{s.n}</b><span>{s.course} · {s.uni}</span><em>{s.a}</em></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  const { leads } = useSite();
  // Registering goes through the enquiry form, so a saved lead with the event's topic means "registered".
  const topicOf = (ev) => `Event: ${ev.title}`;
  const isRegistered = (ev) => leads.some((l) => l.topic === topicOf(ev));
  return EVENTS.map((ev) => (
    <article key={ev.id} className={`card event ${isRegistered(ev) ? 'registered' : ''}`}>
      <div className="date"><b>{ev.d}</b><span>{ev.m}</span></div>
      <div className="info">
        <h3 className="h4">{ev.title}</h3>
        <div className="meta"><span><Icon name="schedule" />{ev.time}</span><span><Icon name="location_on" />{ev.where}</span></div>
      </div>
      {isRegistered(ev)
        ? <Badge tone="green" icon="check">Registered</Badge>
        : <EnquireButton className="btn btn-navy btn-sm" country={ev.country} topic={topicOf(ev)} title="Register for this event">Register</EnquireButton>}
    </article>
  ));
}

function ReferralForm() {
  const { toast, saveLead } = useSite();
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateForm(form, { you: isName, name: isName, phone: isPhone })) return;
    const { you, name, phone } = Object.fromEntries(new FormData(form));
    saveLead({ name: name.trim(), phone: phone.trim(), email: '', country: 'other', level: '', intake: 'Not decided', source: 'Referral', topic: `Referred by ${you.trim()}` });
    form.reset();
    toast('Thank you! Our team will contact your friend within 2 working days.', 'redeem');
  };
  return (
    <form className="stack mt-24" noValidate onSubmit={submit}>
      <label className="field"><span style={{ color: '#fff' }}>Your name</span><input className="input" name="you" /></label>
      <label className="field"><span style={{ color: '#fff' }}>Friend's name</span><input className="input" name="name" /></label>
      <label className="field"><span style={{ color: '#fff' }}>Friend's mobile</span><input className="input" name="phone" type="tel" inputMode="tel" /></label>
      <button className="btn btn-primary btn-block">Send referral</button>
    </form>
  );
}

export default function Community() {
  const ref = useReveal();
  return (
    <main ref={ref}>
      <title>Community — results, reviews &amp; events · DreamScape Overseas Education</title>
      <meta name="description" content="Student results, Google reviews, free webinars and assessment days, and our referral programme." />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumb>Community</Breadcrumb>
          <h1 className="h1">Real students. <em>Real results.</em></h1>
          <p className="lead">Admissions, reviews and free events.</p>
        </div>
      </section>

      <Stories />

      <section className="section white">
        <div className="wrap grid-3 collapse-rev" style={{ gridTemplateColumns: '1fr 2fr' }}>
          <div className="card review-summary" style={{ gridTemplateColumns: '1fr' }} data-reveal>
            <div className="big"><b>4.9</b><div className="stars" style={{ fontSize: 20 }}>★★★★★</div><p className="small muted mt-8">2,312 Google reviews</p></div>
            <div>{RATINGS.map(([label, pct]) => <div key={label} className="rbar"><span>{label}</span><Bar className="gold" pct={pct} /><span>{pct}%</span></div>)}</div>
          </div>
          <div className="grid-2">
            {REVIEWS.map(([avatar, name, who, text]) => (
              <article key={name} className="card review" data-reveal>
                <div className="head"><span className="avatar">{avatar}</span><div><b>{name}</b><span>{who}</span></div></div>
                <div className="stars mt-16">★★★★★</div>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="events">
        <div className="wrap grid-2 collapse" style={{ gridTemplateColumns: '1.6fr 1fr', alignItems: 'start', gap: 28 }}>
          <div>
            <span className="eyebrow">Free events</span>
            <h2 className="h2 mt-16">Webinars &amp; assessment days</h2>
            <div className="mt-32"><Events /></div>
          </div>
          <aside className="card card-navy" id="refer">
            <span className="eyebrow">Refer a friend</span>
            <h3 className="h3 mt-16" style={{ color: '#fff', fontSize: 26 }}>Refer a friend. Both get ₹5,000.</h3>
            <ReferralForm />
            <p className="tiny mt-16" style={{ color: 'rgba(255,255,255,.5)' }}>Voucher issued after enrolment. Terms apply.</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
