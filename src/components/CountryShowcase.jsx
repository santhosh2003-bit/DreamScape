import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CODE, COUNTRIES, PSW, SPECIALIST, SYM } from '../data/site';
import { lakh, toINR, tuitionRange } from '../lib/format';
import { gsap, motion, ScrollTrigger, useGSAP } from '../lib/motion';
import EnquireButton from './EnquireButton';
import Icon from './Icon';

const KEYS = Object.keys(COUNTRIES);
const N = KEYS.length;
const pad = (n) => String(n).padStart(2, '0');

const Stat = ({ label, value, sub }) => <div className="sc-stat"><span>{label}</span><b>{value}</b>{sub && <small>{sub}</small>}</div>;

function shortIntakes(intakes) {
  return intakes.replace(/ \([^)]*\)/g, '').split(' · ').slice(0, 3)
    .map((m) => (/^(Winter|Summer|Fall|Spring)$/.test(m) ? m : m.slice(0, 3))).join(' · ');
}

/** Country tabs. On desktop the section is pinned and scrolling moves through the countries. */
export default function CountryShowcase() {
  const [active, setActive] = useState(0);
  const section = useRef(null);
  const nav = useRef(null);
  const body = useRef(null);
  const watermark = useRef(null);
  const trigger = useRef(null);
  const shown = useRef(0);

  useGSAP(() => {
    if (!motion) return;
    gsap.matchMedia().add('(min-width: 1021px) and (min-height: 640px)', () => {
      const items = gsap.utils.toArray('.sc-item', nav.current);
      trigger.current = ScrollTrigger.create({
        trigger: section.current, start: 'top top', end: `+=${N * 55}%`, pin: true, anticipatePin: 1,
        onUpdate: (self) => {
          const pos = self.progress * N;
          const i = Math.min(N - 1, Math.floor(pos));
          setActive(i);
          items.forEach((el, j) => el.style.setProperty('--p', `${j < i ? 100 : j === i ? Math.min(100, (pos - i) * 100) : 0}%`));
        },
      });
      return () => {
        trigger.current = null;
        items.forEach((el) => el.style.removeProperty('--p'));
      };
    });
  });

  useGSAP(() => {
    if (shown.current === active) return;
    shown.current = active;
    if (!motion) return;
    gsap.fromTo(body.current.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', overwrite: true });
    gsap.fromTo(watermark.current, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', overwrite: true });
  }, { dependencies: [active] });

  const goTo = (index) => {
    const i = (index + N) % N;
    const st = trigger.current;
    if (st) window.scrollTo({ top: st.start + (st.end - st.start) * ((i + 0.5) / N), behavior: 'smooth' });
    else setActive(i);
  };
  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + N) % N;
    goTo(next);
    nav.current.children[next].focus({ preventScroll: true });
  };

  const key = KEYS[active];
  const c = COUNTRIES[key];
  const sym = SYM[c.cur];
  const local = (n) => `${sym}${Math.round(n).toLocaleString('en-GB')}`;

  return (
    <section className="section showcase-sec" id="countries" ref={section}>
      <div className="wrap">
        <div className="sec-head">
          <div><span className="eyebrow">Countries</span><h2 className="h2 mt-16">Where you can study.</h2></div>
          <Link className="link-arrow" to="/destinations">Compare all countries <Icon name="arrow_forward" /></Link>
        </div>
        <div className="showcase">
          <div className="sc-nav" role="tablist" aria-label="Study countries" ref={nav} onKeyDown={onKeyDown}>
            {KEYS.map((k, i) => (
              <button
                key={k} type="button" className={`sc-item ${i < active ? 'past' : ''}`} role="tab" id={`sc-${k}`}
                aria-selected={i === active} aria-controls="sc-panel" tabIndex={i === active ? 0 : -1} onClick={() => goTo(i)}
              >
                <span className="code">{CODE[k]}</span>
                <span><b>{COUNTRIES[k].name}</b><small>From {COUNTRIES[k].tuition[0] === 0 ? '₹0' : lakh(toINR(COUNTRIES[k].tuition[0], COUNTRIES[k].cur))} / yr</small></span>
                <Icon name="chevron_right" className="chev" />
                <i className="prog" aria-hidden="true" />
              </button>
            ))}
          </div>
          <article className="sc-panel" id="sc-panel" role="tabpanel" aria-live="polite" aria-labelledby={`sc-${key}`}>
            <span className="sc-wm" aria-hidden="true" ref={watermark}>{CODE[key]}</span>
            <div className="sc-top">
              <span className="eyebrow">Study in {c.short}</span>
              <div className="sc-ctrl">
                <span className="sc-count"><b>{pad(active + 1)}</b> / <span>{pad(N)}</span></span>
                <button type="button" className="icon-btn" aria-label="Previous country" onClick={() => goTo(active - 1)}><Icon name="arrow_back" /></button>
                <button type="button" className="icon-btn" aria-label="Next country" onClick={() => goTo(active + 1)}><Icon name="arrow_forward" /></button>
              </div>
            </div>
            <div className="sc-body" ref={body}>
              <h3 className="sc-title">{c.name}</h3>
              <p className="sc-tag">{c.tagline}</p>
              <div className="sc-stats">
                <Stat label="Tuition / year" value={tuitionRange(c)} sub={c.tuition[0] === 0 ? 'Public universities: no tuition' : `${local(c.tuition[0])} – ${local(c.tuition[1])}`} />
                <Stat label="Living / year" value={lakh(toINR(c.livingMo * 12, c.cur))} sub={local(c.livingMo * 12)} />
                <Stat label="Work after study" value={PSW[key]} sub={c.facts.visa} />
                <Stat label="Intakes" value={shortIntakes(c.facts.intakes)} sub={`English: ${c.facts.english.split(' ').slice(0, 2).join(' ')}`} />
              </div>
              <div className="sc-foot">
                <div className="pill-list">{c.courses.slice(0, 4).map((x) => <span key={x}>{x}</span>)}</div>
                <div className="sc-acts">
                  <Link className="btn btn-navy btn-sm" to={`/destinations#${key}`}>Explore {c.short} <Icon name="arrow_forward" className="go" /></Link>
                  <EnquireButton className="btn btn-outline btn-sm" country={key} topic={`Study in ${c.name}`} title={`Talk to our ${c.short} specialist`}>
                    Talk to {SPECIALIST[key].split(' ')[0]}, {c.short} specialist
                  </EnquireButton>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
