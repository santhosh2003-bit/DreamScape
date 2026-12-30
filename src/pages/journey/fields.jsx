import { COUNTRIES } from '../../data/site';

export const RESULT_HEADING = { fontSize: 13, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--brand-light)' };
export const countryOptions = Object.entries(COUNTRIES).map(([k, c]) => [k, c.name]);

/** Labelled select. `options` is a list of [value, label]. */
export function SelectField({ label, value, onChange, options, full }) {
  return (
    <label className={`field ${full ? 'full' : ''}`}><span>{label}</span>
      <select className="select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

export function RangeField({ label, value, onChange, ...range }) {
  return (
    <label className="field full"><span>{label}</span>
      <input className="range" type="range" value={value} onChange={(e) => onChange(+e.target.value)} {...range} />
    </label>
  );
}
