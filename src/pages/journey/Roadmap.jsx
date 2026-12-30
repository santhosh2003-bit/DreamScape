import { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import EnquireButton from '../../components/EnquireButton';
import Icon from '../../components/Icon';
import { Badge, Ring } from '../../components/ui';
import { ROADMAP_STAGES as STAGES } from '../../data/journey';
import { useFadeOnChange } from '../../lib/motion';
import { useStoredState } from '../../lib/useStoredState';

const ALL_TASKS = STAGES.flatMap((s, i) => s.tasks.map((task, j) => ({ id: `${i}-${j}`, task })));

export default function Roadmap() {
  const { toast } = useSite();
  const [intake, setIntake] = useStoredState('ds-rm-intake', '2027-09');
  const [done, setDone] = useStoredState('ds-rm', ['0-0']);
  const isStageDone = (i, list = done) => STAGES[i].tasks.every((_, j) => list.includes(`${i}-${j}`));
  const [current, setCurrent] = useState(() => Math.max(0, STAGES.findIndex((_, i) => !isStageDone(i))));
  const detail = useFadeOnChange(current);

  const startDate = (monthsBefore) => {
    const [y, m] = intake.split('-').map(Number);
    return new Date(y, m - 1 - monthsBefore, 1);
  };
  const toggle = (id) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    setDone(next);
    if (next.length > done.length && isStageDone(current, next)) toast(`Stage complete: ${STAGES[current].t}`, 'task_alt');
  };

  const nextTask = ALL_TASKS.find((t) => !done.includes(t.id));
  const stage = STAGES[current];

  return (
    <>
      <div className="card-head">
        <div><h2 className="h3" style={{ fontSize: 28 }}>Your application roadmap</h2><p className="muted small">Tick tasks as you finish them — your progress is saved on this device.</p></div>
        <label className="field" style={{ minWidth: 200 }}><span>Target intake</span>
          <select className="select" value={intake} onChange={(e) => setIntake(e.target.value)}>
            <option value="2027-09">September 2027</option><option value="2028-01">January 2028</option><option value="2028-02">February 2028 (Australia)</option>
          </select>
        </label>
      </div>
      <div className="roadmap">
        <div>
          <div className="card" style={{ display: 'flex', gap: 18, alignItems: 'center', marginBottom: 14 }}>
            <Ring pct={Math.round((done.length / ALL_TASKS.length) * 100)} size={92} />
            <div><b>{done.length} of {ALL_TASKS.length} tasks done</b><p className="small muted mt-8">{nextTask ? `Next: ${nextTask.task}` : 'Every task is complete — you are ready to fly!'}</p></div>
          </div>
          <div className="rm-steps" role="tablist" aria-label="Stages">
            {STAGES.map((s, i) => {
              const start = startDate(s.m);
              const complete = isStageDone(i);
              return (
                <button key={s.t} type="button" className={`rm-step ${complete ? 'done' : ''}`} role="tab" aria-selected={i === current} onClick={() => setCurrent(i)}>
                  <span className="n">{complete ? <Icon name="check" style={{ fontSize: 18 }} /> : i + 1}</span>
                  <span><b>{s.t}</b><small>Start by {start.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</small></span>
                  {complete ? <Badge tone="green">Done</Badge> : start < new Date() && <Badge tone="red">Behind</Badge>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="card rm-detail" ref={detail}>
          <span className="eyebrow">Stage {current + 1} of {STAGES.length}</span>
          <h3 className="h3 mt-16" style={{ fontSize: 26 }}>{stage.t}</h3>
          <p className="muted mt-8">{stage.d} Recommended start: <b>{startDate(stage.m).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b> ({stage.m} month{stage.m > 1 && 's'} before intake).</p>
          <div className="mt-24">
            {stage.tasks.map((task, j) => {
              const id = `${current}-${j}`;
              return <label key={id} className={`check ${done.includes(id) ? 'done' : ''}`}><input type="checkbox" checked={done.includes(id)} onChange={() => toggle(id)} /><span>{task}</span></label>;
            })}
          </div>
          <EnquireButton className="btn btn-outline btn-sm mt-24" topic={`Roadmap help: ${stage.t}`}>Ask a counsellor about this stage</EnquireButton>
        </div>
      </div>
    </>
  );
}
