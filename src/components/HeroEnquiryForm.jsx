import { useRef, useState } from 'react';
import { useSite } from '../context/SiteContext';
import { gsap, motion, useGSAP } from '../lib/motion';
import { isEmail, isName, isPhone, validateForm } from '../lib/validate';
import Icon from './Icon';

export default function HeroEnquiryForm() {
  const { toast, saveLead } = useSite();
  const [lead, setLead] = useState(null);
  const done = useRef(null);

  useGSAP(() => {
    if (lead && motion) gsap.from(done.current.children, { y: 14, opacity: 0, stagger: 0.07, duration: 0.5, ease: 'power3.out' });
  }, { dependencies: [lead] });

  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateForm(form, { name: isName, phone: isPhone, email: isEmail })) {
      toast('Please check the highlighted fields.', 'info');
      return;
    }
    const { consent, ...data } = Object.fromEntries(new FormData(form));
    if (!consent) {
      toast('Please tick the consent box so we can contact you.', 'info');
      return;
    }
    setLead(saveLead({ ...data, level: "Master's", topic: 'Free profile evaluation (home page)' }));
  };

  return (
    <div className="lead-card" data-hero-card>
      {lead ? (
        <div className="success-box" ref={done}>
          <div className="tick"><Icon name="check" /></div>
          <h3 className="h3">Request received</h3>
          <p className="muted small mt-8">A counsellor will call you within one working day.</p>
          <span className="ref">Reference {lead.ref}</span>
        </div>
      ) : (
        <div>
          <h2 className="h3">Get a free profile evaluation</h2>
          <p className="small muted mt-8">A counsellor calls you within one working day.</p>
          <form className="form-grid" noValidate onSubmit={submit}>
            <label className="field full"><span>Full name</span><input className="input" name="name" autoComplete="name" /></label>
            <label className="field"><span>Mobile</span><input className="input" name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label>
            <label className="field"><span>Email</span><input className="input" name="email" type="email" autoComplete="email" /></label>
            <label className="field"><span>Country</span>
              <select className="select" name="country">
                <option value="uk">United Kingdom</option><option value="usa">United States</option><option value="canada">Canada</option>
                <option value="australia">Australia</option><option value="germany">Germany</option><option value="other">Not sure yet</option>
              </select>
            </label>
            <label className="field"><span>Intake</span>
              <select className="select" name="intake"><option>Sep 2027</option><option>Jan 2027</option><option>Jan 2028</option><option>Not decided</option></select>
            </label>
            <label className="check full"><input type="checkbox" name="consent" /><span>I agree to be contacted about my study plans.</span></label>
            <button className="btn btn-primary btn-block full" type="submit">Get free evaluation <Icon name="arrow_forward" className="go" /></button>
          </form>
        </div>
      )}
    </div>
  );
}
