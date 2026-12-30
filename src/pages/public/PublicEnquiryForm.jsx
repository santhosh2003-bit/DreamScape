import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GUIDES } from '../../data/guides';
import { store } from '../../lib/useStoredState';

export default function PublicEnquiryForm() {
  const [params] = useSearchParams();
  const [sent, setSent] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const success = useRef(null);
  // The fields stay mounted after sending so that "Edit your enquiry" brings the answers back.
  const whenEditing = { display: sent ? 'none' : undefined };

  useEffect(() => {
    if (sent) success.current.focus();
  }, [sent]);

  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = form.reportValidity();
    setInvalid(!ok);
    if (!ok) return;
    const record = {
      ...Object.fromEntries(new FormData(form)),
      createdAt: new Date().toISOString(),
      source: window.location.pathname + window.location.search,
    };
    const key = 'dreamscape-public-preview-enquiries';
    store.set(key, [...store.get(key, []), record]);
    setSent(true);
  };

  return (
    <form id="enquiry-form" className="enquiry-form" noValidate onSubmit={submit}>
      <div className="form-heading" style={whenEditing}>
        <span>LET’S GET TO KNOW YOUR PLANS</span>
        <span className="required-note">* Required</span>
      </div>
      <div className="form-grid" style={whenEditing}>
        <label>
          Full name *<input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label>
          Preferred contact *
          <select name="preference" required>
            <option value="">Choose one</option>
            <option>Phone</option>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </label>
        <label className="full">
          Phone or WhatsApp number *
          <input name="phone" type="tel" autoComplete="tel" required placeholder="Include country code if possible" />
        </label>
        <label className="full">
          Email address
          <input name="email" type="email" autoComplete="email" placeholder="name@example.com" />
        </label>
        <label>
          Study level *
          <select name="level" required>
            <option value="">Choose a level</option>
            <option>Foundation or pathway</option>
            <option>Diploma</option>
            <option>Bachelor’s</option>
            <option>Master’s</option>
            <option>PhD / doctoral</option>
            <option>Other</option>
            <option>Still deciding</option>
          </select>
        </label>
        <label>
          Destination *
          <select name="country" required defaultValue={GUIDES[params.get('country')]?.name}>
            <option value="">Choose a destination</option>
            <option>Germany</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
            <option>Australia</option>
            <option>Still deciding</option>
          </select>
        </label>
        <label className="full">
          What would you like help with? <span className="optional">Optional</span>
          <textarea name="message" rows="3" placeholder="Your goals or questions"></textarea>
        </label>
        <label className="consent full">
          <input type="checkbox" name="consent" required />
          <span>
            I agree that DreamScape may use these details to respond to my enquiry.{' '}
            <Link to="/public-site#privacy">Privacy information</Link> <b>*</b>
          </span>
        </label>
        <div id="form-error" className="form-error full" role="alert" hidden={!invalid}>
          Please complete the required fields and select consent.
        </div>
        <button className="button full submit-button" type="submit">
          Request free counselling <span>↗</span>
        </button>
        <p className="form-foot full">
          Preview only: enquiries are saved in this browser and are not sent to DreamScape. A live intake channel and privacy
          notice need confirmation before publication.
        </p>
      </div>
      <div className="form-success" role="status" tabIndex={-1} ref={success} hidden={!sent}>
        <span>✓</span>
        <h3>Thanks for reaching out.</h3>
        <p>Your preview enquiry was saved in this browser. The live team contact route still needs to be confirmed.</p>
        <button type="button" className="text-link" onClick={() => setSent(false)}>
          Edit your enquiry ↗
        </button>
      </div>
    </form>
  );
}
