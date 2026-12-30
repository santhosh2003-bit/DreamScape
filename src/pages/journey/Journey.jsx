import { useLocation, useNavigate } from 'react-router-dom';
import EnquireButton from '../../components/EnquireButton';
import Icon from '../../components/Icon';
import { Breadcrumb } from '../../components/ui';
import { useFadeOnChange } from '../../lib/motion';
import CostCalculator from './CostCalculator';
import DocumentChecklist from './DocumentChecklist';
import EligibilityChecker from './EligibilityChecker';
import IeltsPlanner from './IeltsPlanner';
import Roadmap from './Roadmap';
import Scholarships from './Scholarships';

// `hidden` tools have no tab, as in the original page, but still open from a link such as /journey#scholarships.
// Remove `hidden` to show the tab.
const TOOLS = [
  { id: 'roadmap', icon: 'route', label: 'My roadmap', Tool: Roadmap, hidden: true },
  { id: 'eligibility', icon: 'fact_check', label: 'Eligibility checker', Tool: EligibilityChecker },
  { id: 'cost', icon: 'calculate', label: 'Cost & loan calculator', Tool: CostCalculator, hidden: true },
  { id: 'scholarships', icon: 'workspace_premium', label: 'Scholarships', Tool: Scholarships, hidden: true },
  { id: 'tests', icon: 'translate', label: 'IELTS planner', Tool: IeltsPlanner },
  { id: 'documents', icon: 'folder_open', label: 'Document checklist', Tool: DocumentChecklist },
];
const TABS = TOOLS.filter((t) => !t.hidden);

export default function Journey() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const active = TOOLS.find((t) => t.id === hash.slice(1)) ?? TABS[0];
  const panel = useFadeOnChange(active.id);
  const select = (id) => navigate(`#${id}`, { replace: true, state: { keepScroll: true } });

  const onKeyDown = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = TABS[(i + step + TABS.length) % TABS.length];
    select(next.id);
    document.getElementById(`t-${next.id}`).focus();
  };

  return (
    <main>
      <title>Journey Hub — study-abroad tools · DreamScape Overseas Education</title>
      <meta name="description" content="Free study-abroad tools: application roadmap, eligibility checker, cost and education-loan calculator, scholarship finder, IELTS planner and visa document checklists." />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumb>Journey Hub</Breadcrumb>
          <div className="row">
            <div>
              <h1 className="h1">Plan every step <em>with free tools.</em></h1>
              <p className="lead">Eligibility, costs, scholarships and documents — in one place.</p>
            </div>
            <EnquireButton className="btn btn-primary" topic="Journey Hub — review my plan">Have a counsellor review my plan <Icon name="arrow_forward" className="go" /></EnquireButton>
          </div>
        </div>
      </section>

      <section className="section tight" data-hash-root>
        <div className="wrap">
          <div className="tabs" role="tablist" aria-label="Journey tools">
            {TABS.map((t, i) => (
              <button
                key={t.id} type="button" className="tab" role="tab" id={`t-${t.id}`} aria-controls={t.id} aria-selected={t === active}
                tabIndex={t === active || (active.hidden && i === 0) ? 0 : -1} onClick={() => select(t.id)} onKeyDown={(e) => onKeyDown(e, i)}
              >
                <Icon name={t.icon} />{t.label}
              </button>
            ))}
          </div>
          <div className="tab-panel" role="tabpanel" id={active.id} aria-label={active.label} ref={panel}>
            <active.Tool />
          </div>
        </div>
      </section>
    </main>
  );
}
