import { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { Badge } from '../../components/ui';
import { COACHING_BATCHES, IELTS_REQUIREMENTS } from '../../data/journey';
import { RESULT_HEADING } from './fields';

const SKILLS = ['Listening', 'Reading', 'Writing', 'Speaking'];

/** IELTS rounds the average to the nearest half band, with .25 and .75 rounded up. */
const overallBand = (scores) => Math.floor((scores.reduce((a, b) => a + b) / 4) * 2 + 0.5) / 2;

export default function IeltsPlanner() {
  const { openEnquiry } = useSite();
  const [scores, setScores] = useState([7, 6.5, 6, 6.5]);
  const [batch, setBatch] = useState('');
  const overall = overallBand(scores);
  const lowest = Math.min(...scores);

  return (
    <div className="tool-grid">
      <div className="card">
        <h2 className="h3" style={{ fontSize: 28 }}>IELTS score planner</h2>
        <p className="muted small mt-8">Enter your practice or actual band scores to see your overall band and where you qualify.</p>
        <div className="mt-24">
          {SKILLS.map((skill, i) => (
            <div key={skill} className="slider-row">
              <label htmlFor={`band-${i}`}>{skill}</label>
              <input className="range" id={`band-${i}`} type="range" min="4" max="9" step=".5" value={scores[i]} onChange={(e) => setScores(scores.map((s, j) => (j === i ? +e.target.value : s)))} />
              <output>{scores[i].toFixed(1)}</output>
            </div>
          ))}
        </div>
        <div className="card card-gold mt-24" style={{ boxShadow: 'none' }}>
          <h3 className="h4">DreamScape IELTS &amp; PTE coaching</h3>
          <p className="small muted mt-8">Batches of 12 students · 6 weeks · 2 free mock tests · trainer feedback on every essay.</p>
          <div className="slots">
            {COACHING_BATCHES.map((b) => <button key={b} type="button" className="slot" aria-pressed={b === batch} onClick={() => setBatch(b)}>{b}</button>)}
          </div>
          <button
            type="button" className="btn btn-navy btn-sm mt-16"
            onClick={() => openEnquiry({ topic: `IELTS demo class${batch && ` — ${batch.split(' · ').slice(0, 2).join(' · ')}`}`, title: 'Book a free IELTS demo class' })}
          >
            Book a free demo class
          </button>
        </div>
      </div>
      <div className="result-card">
        <span className="eyebrow">Overall band</span>
        <div className="serif-num mt-16" style={{ fontSize: 64 }}>{overall.toFixed(1)}</div>
        <p className="muted small mt-8">Lowest band: {SKILLS[scores.indexOf(lowest)]} ({lowest.toFixed(1)}). Improving it by 0.5 has the biggest effect on your options.</p>
        <h4 className="mt-24" style={RESULT_HEADING}>Typical requirements</h4>
        <div className="mt-8">
          {IELTS_REQUIREMENTS.map(([name, needOverall, needMin]) => (
            <div key={name} className="req-row">
              <span>{name} <span style={{ color: 'rgba(255,255,255,.55)' }}>· {needOverall.toFixed(1)} (no band &lt; {needMin.toFixed(1)})</span></span>
              {overall >= needOverall && lowest >= needMin ? <Badge tone="green">Meets</Badge> : <Badge tone="gold">Not yet</Badge>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
