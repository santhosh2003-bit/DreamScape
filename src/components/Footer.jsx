import { Link, useLocation } from 'react-router-dom';
import { CONTACT, COUNTRIES, OFFICES } from '../data/site';
import { useSite } from '../context/SiteContext';
import Brand from './Brand';
import EnquireButton from './EnquireButton';
import Icon from './Icon';

// These pages end with their own call-to-action band.
const HAS_OWN_CTA = ['/', '/destinations'];

const SERVICES = [
  ['/#services', 'Profile evaluation'],
  ['/universities', 'Course & university finder'],
  ['/journey#tests', 'IELTS / PTE coaching'],
  ['/journey#scholarships', 'Scholarships & loans'],
  ['/journey#documents', 'Visa documentation'],
];
const COMPANY = [
  ['/community', 'Success stories'],
  ['/community#events', 'Events & webinars'],
  ['/#team', 'Our counsellors'],
  ['/portal', 'Student portal'],
  ['/crm', 'Counsellor login'],
];

const LinkColumn = ({ title, links }) => (
  <div>
    <h4>{title}</h4>
    <ul>{links.map(([to, label]) => <li key={label}><Link to={to}>{label}</Link></li>)}</ul>
  </div>
);

export default function Footer() {
  const { toast } = useSite();
  const { pathname } = useLocation();

  return (
    <>
      <footer id="site-footer" className="site-footer">
        {!HAS_OWN_CTA.includes(pathname) && (
          <div className="footer-cta"><div className="wrap">
            <div><span className="eyebrow">Free, no-obligation</span><h3 className="h3 mt-16">Talk to a certified counsellor this week.</h3></div>
            <div className="acts">
              <EnquireButton className="btn btn-primary">Book free counselling <Icon name="arrow_forward" className="go" /></EnquireButton>{' '}
              <a className="btn btn-ghost" href={`tel:${CONTACT.tel}`}><Icon name="call" />Call us</a>
            </div>
          </div></div>
        )}
        <div className="wrap">
          <div className="footer-top">
            <div>
              <Brand className="light" />
              <p className="mt-24" style={{ maxWidth: 340 }}>Study-abroad counselling, admissions and visa guidance.</p>
              <div className="assure">
                <span><Icon name="verified_user" />Written service agreement</span>
                <span><Icon name="lock" />Data kept confidential</span>
                <span><Icon name="support_agent" />Support until you graduate</span>
              </div>
            </div>
            <LinkColumn title="Study in" links={Object.entries(COUNTRIES).map(([k, c]) => [`/destinations#${k}`, c.name])} />
            <LinkColumn title="Services" links={SERVICES} />
            <LinkColumn title="Company" links={COMPANY} />
            <div id="offices">
              <h4>Visit us · {CONTACT.hours}</h4>
              {OFFICES.map((o) => <div className="office" key={o.city}><b>{o.city}</b>{o.area}</div>)}
              <form
                className="news-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  e.currentTarget.reset();
                  toast("Subscribed — we'll email you before each intake deadline.");
                }}
              >
                <input className="input" type="email" required placeholder="Email for intake alerts" aria-label="Email for intake alerts" />
                <button className="btn btn-primary btn-sm" style={{ height: 46 }}>Subscribe</button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 DreamScape Overseas Education. All rights reserved.</span>
            {/* These pages do not exist yet. */}
            <nav>
              {['Privacy policy', 'Terms of service', 'Refund policy', 'Grievance redressal'].map((t) => (
                <a key={t} href="#" onClick={(e) => e.preventDefault()}>{t}</a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
      <EnquireButton className="float-help" topic="Callback request">
        <span className="ic"><Icon name="support_agent" /></span><span className="txt">Talk to a counsellor</span>
      </EnquireButton>
    </>
  );
}
