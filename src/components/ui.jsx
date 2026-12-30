import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

/** Circular progress. `children` is the label in the middle. */
export function Ring({ pct, size, children }) {
  const [shown, setShown] = useState(0); // starts empty so the CSS transition runs on load
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(Math.max(0, Math.min(100, pct))));
    return () => cancelAnimationFrame(id);
  }, [pct]);
  return (
    <div className="ring" style={size && { width: size, height: size }}>
      <svg viewBox="0 0 120 120">
        <circle className="ring-bg" cx="60" cy="60" r="52" />
        <circle className="ring-fill" cx="60" cy="60" r="52" style={{ strokeDashoffset: 326.7 * (1 - shown / 100) }} />
      </svg>
      <b style={size && { fontSize: 22 }}>{children ?? `${pct}%`}</b>
    </div>
  );
}

export const Bar = ({ pct, className = '' }) => (
  <div className={`bar ${className}`.trim()}><i style={{ '--w': `${pct}%` }} /></div>
);

/** Badge colours carry meaning: green = done, gold = pending, red = action required, blue = info. */
export const Badge = ({ tone = '', icon, children, ...rest }) => (
  <span className={`badge ${tone && `b-${tone}`}`.trim()} {...rest}>{icon && <Icon name={icon} />}{children}</span>
);

/** University monogram. */
export function Mono({ uni }) {
  const letters = uni
    .replace(/University of |University|Technical |College|Univ\. of /g, '')
    .trim().split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join('').slice(0, 3);
  return <span className="mono" aria-hidden="true">{letters || uni[0]}</span>;
}

export function Breadcrumb({ children }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><Icon name="chevron_right" /><span>{children}</span></nav>
  );
}

const COUNTRY_FILTERS = [['uk', 'UK'], ['usa', 'USA'], ['canada', 'Canada'], ['australia', 'Australia'], ['germany', 'Germany']];

/** Segmented country filter. */
export function CountryFilter({ value, onChange, withAll = true, label = 'Filter by country' }) {
  const items = withAll ? [['all', 'All'], ...COUNTRY_FILTERS] : COUNTRY_FILTERS;
  return (
    <div className="seg" role="group" aria-label={label}>
      {items.map(([k, l]) => <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)}>{l}</button>)}
    </div>
  );
}
