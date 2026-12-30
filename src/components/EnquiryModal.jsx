import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COUNTRIES, OFFICES } from '../data/site';
import { useSite } from '../context/SiteContext';
import { gsap, motion, useGSAP } from '../lib/motion';
import { isEmail, isName, isPhone, validateForm } from '../lib/validate';
import Icon from './Icon';
import Modal from './Modal';

const Options = ({ list }) => list.map((o) => <option key={o}>{o}</option>);

function EnquiryForm({ enquiry, onClose }) {
  const { toast, saveLead } = useSite();
  const [lead, setLead] = useState(null);
  const done = useRef(null);

  useGSAP(() => {
    if (lead && motion) gsap.from(done.current.children, { y: 16, opacity: 0, stagger: 0.07, duration: 0.5, ease: 'power3.out' });
  }, { dependencies: [lead] });

  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const valid = validateForm(form, { name: isName, phone: isPhone, email: isEmail });
    if (!form.elements.consent.checked) {
      toast('Please tick the consent box so we can contact you.', 'info');
      return;
    }
    if (!valid) return;
    const { consent, ...data } = Object.fromEntries(new FormData(form));
    setLead(saveLead(data));
  };

  if (lead) {
    return (
      <div className="success-box" ref={done}>
        <div className="tick"><Icon name="check" /></div>
        <h2 className="h3" id="enq-title" style={{ fontSize: 28 }}>Thank you, {lead.name.trim().split(' ')[0]}!</h2>
        <p className="muted mt-8">Your request is with our team. A counsellor will call you within one working day.</p>
        <span className="ref">Reference {lead.ref}</span>
        <div className="mt-24" style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn btn-outline btn-sm" to="/journey#eligibility" onClick={onClose}>Check eligibility meanwhile</Link>
          <button type="button" className="btn btn-navy btn-sm" onClick={onClose}>Done</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <span className="eyebrow">{enquiry.topic || 'Free counselling'}</span>
      <h2 className="h3 mt-16" id="enq-title" style={{ fontSize: 28 }}>{enquiry.title || 'Book your free counselling session'}</h2>
      <p className="muted small mt-8">A counsellor will call you within one working day to confirm a slot.</p>
      <form className="form-grid mt-24" noValidate onSubmit={submit}>
        <label className="field"><span>Full name *</span><input className="input" name="name" autoComplete="name" required /></label>
        <label className="field"><span>Mobile number *</span><input className="input" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile" required /></label>
        <label className="field full"><span>Email *</span><input className="input" name="email" type="email" autoComplete="email" required /></label>
        <label className="field"><span>Preferred country</span>
          <select className="select" name="country" defaultValue={COUNTRIES[enquiry.country] ? enquiry.country : 'uk'}>
            {Object.entries(COUNTRIES).map(([k, c]) => <option key={k} value={k}>{c.name}</option>)}
            <option value="other">Other / not sure yet</option>
          </select>
        </label>
        <label className="field"><span>Study level</span>
          <select className="select" name="level" defaultValue={enquiry.level}><Options list={["Master's", "Bachelor's", 'PG Diploma', 'MBA', 'PhD']} /></select>
        </label>
        <label className="field"><span>Planned intake</span><select className="select" name="intake"><Options list={['Sep 2027', 'Jan 2027', 'Jan 2028', 'Not decided']} /></select></label>
        <label className="field"><span>English test</span><select className="select" name="english"><Options list={['Not taken yet', 'IELTS', 'PTE', 'TOEFL', 'Duolingo']} /></select></label>
        <label className="field"><span>Session type</span><select className="select" name="mode"><Options list={['Video call', 'Office visit', 'Phone call']} /></select></label>
        <label className="field"><span>Nearest office</span><select className="select" name="branch"><Options list={OFFICES.map((o) => o.city.replace(' (Head office)', ''))} /></select></label>
        <input type="hidden" name="topic" value={enquiry.topic || ''} />
        <label className="check full"><input type="checkbox" name="consent" required /><span>I agree to be contacted by DreamScape by call, SMS, email or WhatsApp about my study plans.</span></label>
        <button className="btn btn-primary btn-block full" type="submit">Request my free session <Icon name="arrow_forward" className="go" /></button>
      </form>
    </div>
  );
}

export default function EnquiryModal({ enquiry, onClose }) {
  return (
    <Modal
      id="enquiry" open={enquiry.open} onClose={onClose} labelledBy="enq-title"
      aside={
        <aside className="modal-aside">
          <span className="eyebrow">What you get</span>
          <h3 className="h3">A 45-minute session with a certified counsellor.</h3>
          <ul>
            {['Profile evaluation & admission chances', 'Shortlist of 6–8 best-fit universities', 'Total cost, scholarships & loan options', 'Month-by-month application plan'].map((t) => (
              <li key={t}><Icon name="task_alt" />{t}</li>
            ))}
          </ul>
          <p className="quote">Counselling is free. Any paid service is explained in writing before you decide.</p>
        </aside>
      }
    >
      {/* A new id gives every opening a fresh form. */}
      <EnquiryForm key={enquiry.id} enquiry={enquiry} onClose={onClose} />
    </Modal>
  );
}
