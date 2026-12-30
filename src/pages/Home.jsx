import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CountryShowcase from '../components/CountryShowcase';
import EnquireButton from '../components/EnquireButton';
import HeroEnquiryForm from '../components/HeroEnquiryForm';
import Icon from '../components/Icon';
import { CONTACT } from '../data/site';
import { gsap, motion, SplitText, useGSAP, useReveal } from '../lib/motion';

const PROOF = [['12,000+', 'Students counselled'], ['96%', 'Visa success'], ['650+', 'Universities'], ['4.9 ★', 'Google rating']];
const UNIVERSITIES = [
  'University of Manchester', 'Technical University of Munich', 'University of Toronto', 'UNSW Sydney', 'Monash University',
  'Arizona State University', 'University of Glasgow', 'RWTH Aachen University', 'University of Leeds', 'Northeastern University',
];
const SERVICES = [
  ['person_search', 'Profile evaluation'], ['account_balance', 'University shortlisting'], ['edit_document', 'Applications, SOP & LOR'],
  ['translate', 'IELTS / PTE coaching'], ['workspace_premium', 'Scholarships'], ['account_balance_wallet', 'Education loans'],
  ['verified', 'Visa guidance'], ['support_agent', 'Post-admission support'],
];
const STEPS = [
  ['Free counselling', 'Week 1'], ['Shortlist & tests', 'Weeks 2–6'], ['Applications', 'Months 2–4'],
  ['Offers & funding', 'Months 4–6'], ['Visa & enrolment', 'Months 6–8'],
];
const RESULTS = [
  ['story-2.jpg', 'Priya Sharma', 'MSc Data Science · University of Manchester', '£5,000 scholarship'],
  ['story-3.jpg', 'Aarav Kulkarni', 'MSc Informatics · TU Munich', 'Visa approved in 5 weeks'],
  ['story-4.jpg', 'Ananya Iyer', 'Master of IT · UNSW Sydney', '20% tuition waiver'],
];

function Hero() {
  const ref = useRef(null);
  useGSAP(() => {
    if (!motion) return;
    SplitText.create('[data-hero-title]', {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1, stagger: 0.1, delay: 0.1, ease: 'power3.out' }),
    });
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('[data-hero]', { y: 18, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: 'all' }, 0.25)
      .from('[data-hero-card]', { y: 36, opacity: 0, duration: 1, clearProps: 'all' }, 0.35)
      .from('.proof b', { y: 10, opacity: 0, stagger: 0.06, duration: 0.5 }, 0.7);
  }, { scope: ref });

  return (
    <section className="hero" ref={ref}>
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow" data-hero>Study-abroad consultancy</span>
          <h1 className="h1 mt-24" data-hero-title>Admission to top universities abroad, <em>guided by experts.</em></h1>
          <p className="lead" data-hero>Counselling, applications, scholarships, education loans and visa — one team, start to finish.</p>
          <div className="hero-actions" data-hero>
            <EnquireButton className="btn btn-primary">Book free counselling <Icon name="arrow_forward" className="go" /></EnquireButton>
            <Link className="btn btn-outline" to="/journey#eligibility"><Icon name="fact_check" />Check eligibility</Link>
          </div>
          <div className="proof" data-hero>
            {PROOF.map(([n, label]) => <div key={label}><b>{n}</b><span>{label}</span></div>)}
          </div>
        </div>
        <HeroEnquiryForm />
      </div>
    </section>
  );
}

function UniversityMarquee() {
  const ref = useRef(null);
  const loop = useRef(null);
  useGSAP(() => {
    if (motion) loop.current = gsap.to(ref.current, { xPercent: -50, duration: 45, ease: 'none', repeat: -1 });
  });
  return (
    <section className="logo-band" aria-label="Universities our students have joined">
      <p>Our students study at</p>
      <div className="marquee" ref={ref} onMouseEnter={() => loop.current?.timeScale(0.2)} onMouseLeave={() => loop.current?.timeScale(1)}>
        {/* Listed twice so the loop is seamless */}
        {[...UNIVERSITIES, ...UNIVERSITIES].map((u, i) => <span key={i} aria-hidden={i >= UNIVERSITIES.length || undefined}>{u}</span>)}
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef(null);
  const [reached, setReached] = useState(motion ? 0 : STEPS.length);
  useGSAP(() => {
    if (!motion) return;
    gsap.fromTo('.pl-fill', { drawSVG: '0%' }, {
      drawSVG: '100%', ease: 'none',
      scrollTrigger: {
        trigger: ref.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.6,
        onUpdate: ({ progress }) => setReached(STEPS.filter((_, i) => progress >= i / (STEPS.length - 1) - 0.02).length),
      },
    });
  }, { scope: ref });

  return (
    <section className="section white">
      <div className="wrap">
        <div className="sec-head center"><span className="eyebrow">How it works</span><h2 className="h2">Five steps to your admission.</h2></div>
        <div className="process" ref={ref}>
          <div className="process-line" aria-hidden="true">
            <svg viewBox="0 0 1000 4" preserveAspectRatio="none">
              <line x1="0" y1="2" x2="1000" y2="2" stroke="#e5dfd3" strokeWidth="3" />
              <line className="pl-fill" x1="0" y1="2" x2="1000" y2="2" stroke="#14532d" strokeWidth="3" />
            </svg>
          </div>
          {STEPS.map(([title, when], i) => (
            <div key={title} className={`p-step ${i < reached ? 'on' : ''}`}><div className="num">{i + 1}</div><h4>{title}</h4><span className="when">{when}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const ref = useReveal();
  return (
    <main ref={ref}>
      <title>DreamScape Overseas Education — Study abroad counselling</title>
      <meta name="description" content="Free study-abroad counselling for the UK, USA, Canada, Australia and Germany: admissions, scholarships, education loans and visa guidance." />
      <Hero />
      <UniversityMarquee />

      <section className="section" id="services">
        <div className="wrap">
          <div className="sec-head center"><span className="eyebrow">Our services</span><h2 className="h2">Everything for your admission, in one place.</h2></div>
          <div className="svc-grid">
            {SERVICES.map(([icon, label]) => <div key={label} className="svc-tile" data-reveal><Icon name={icon} /><b>{label}</b></div>)}
          </div>
        </div>
      </section>

      <Process />
      <CountryShowcase />

      <section className="section white">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="eyebrow">Student results</span><h2 className="h2 mt-16">Recent admissions.</h2></div>
            <Link className="link-arrow" to="/community">All success stories <Icon name="arrow_forward" /></Link>
          </div>
          <div className="grid-3">
            {RESULTS.map(([img, name, course, result]) => (
              <article key={name} className="card result" data-reveal><img src={`/assets/img/${img}`} alt="" loading="lazy" /><div><b>{name}</b><span>{course}</span><em>{result}</em></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-band" data-reveal>
            <div style={{ position: 'relative', zIndex: 1 }}><span className="eyebrow">Free counselling</span><h2 className="h2 mt-16">Talk to a certified counsellor.</h2></div>
            <div className="opts">
              <EnquireButton className="cta-opt" topic="Video counselling"><Icon name="videocam" /><div><b>Video session</b><span>45 minutes · free</span></div><Icon name="arrow_forward" className="go" /></EnquireButton>
              <a className="cta-opt" href={`tel:${CONTACT.tel}`}><Icon name="call" /><div><b>{CONTACT.phone}</b><span>Mon–Sat · 10:00–19:00</span></div><Icon name="arrow_forward" className="go" /></a>
              <EnquireButton className="cta-opt" topic="Office visit"><Icon name="storefront" /><div><b>Visit an office</b><span>Bengaluru · Hyderabad · Pune · Chennai</span></div><Icon name="arrow_forward" className="go" /></EnquireButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
