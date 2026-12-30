import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CONTACT } from '../data/site';
import { gsap, motion, useGSAP } from '../lib/motion';
import Brand from './Brand';
import EnquireButton from './EnquireButton';
import Icon from './Icon';
import { useSite } from '../context/SiteContext';

const NAV = [
  ['/', 'Home'],
  ['/destinations', 'Destinations'],
  ['/universities', 'Universities'],
  // ['/journey', 'Journey Hub'],
  ['/community', 'Community'],
  ['/portal', 'Student Portal'],
];

/** Hides the header when scrolling down and shows it when scrolling up. */
function useHeaderScroll(ref) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      const moved = Math.abs(delta) > 6;
      if (moved) lastY = y;
      const hide = delta > 0 && y > 240 && !ref.current.contains(document.activeElement);
      setState((s) => {
        const next = { scrolled: y > 10, hidden: moved ? hide : s.hidden };
        return next.scrolled === s.scrolled && next.hidden === s.hidden ? s : next;
      });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [ref]);
  return state;
}

export default function Header() {
  const { openEnquiry } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef(null);
  const { scrolled, hidden } = useHeaderScroll(ref);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Logo intro: the sun rises out of the book
  useGSAP(() => {
    if (!motion) return;
    gsap.from('.wrap > *', { y: -12, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'all' });
    gsap.from('.mk-sun', { y: 9, duration: 1.1, ease: 'power3.out', delay: 0.15 });
    gsap.from('.mk-rays path', { opacity: 0, scale: 0, transformOrigin: '50% 100%', stagger: 0.08, duration: 0.5, ease: 'back.out(3)', delay: 0.6 });
  }, { scope: ref });

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div className="contacts">
            <a href={`tel:${CONTACT.tel}`}><Icon name="call" />{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}><Icon name="mail" />{CONTACT.email}</a>
            <a
              href="#offices"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('offices')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            >
              <Icon name="location_on" />4 offices in India
            </a>
          </div>
          <a className="notice" href="#enquiry" onClick={(e) => { e.preventDefault(); openEnquiry({ topic: 'September 2027 intake' }); }}>
            <Icon name="campaign" />
            <span><b>Sep 2027 intake</b><span className="long"> — applications are open.</span> Book free counselling</span>
            <Icon name="arrow_forward" />
          </a>
        </div>
      </div>
      <header id="site-header" ref={ref} className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''}`}>
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Main">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </nav>
          <div className="header-cta">
            <EnquireButton className="btn btn-primary btn-sm">Free counselling <Icon name="arrow_forward" className="go" /></EnquireButton>
            <button type="button" className="icon-btn burger" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
          </div>
        </div>
      </header>
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="Menu" onClick={(e) => e.target.closest('a') && closeMenu()}>
        <div className="top"><Brand /><button type="button" className="icon-btn" aria-label="Close menu" onClick={closeMenu}><Icon name="close" /></button></div>
        {NAV.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `m-link ${isActive ? 'active' : ''}`}>{label}<Icon name="chevron_right" /></NavLink>
        ))}
        <Link className="m-link" to="/crm">Counsellor CRM<Icon name="chevron_right" /></Link>
        <EnquireButton className="btn btn-primary btn-block mt-24" onClick={closeMenu}>Book free counselling</EnquireButton>
        <a className="btn btn-outline btn-block mt-8" href={`tel:${CONTACT.tel}`}><Icon name="call" />{CONTACT.phone}</a>
      </div>
    </>
  );
}
