import { Link, useSearchParams } from 'react-router-dom';
import { guideKey, GUIDES } from '../../data/guides';

export default function DestinationGuide() {
  const [params] = useSearchParams();
  const key = guideKey(params);
  const guide = GUIDES[key];
  const enquiryUrl = `/public-site?country=${key}#enquiry`;

  return (
    <main>
      <title>{`Study in ${guide.name} — DreamScape destination guide`}</title>
      <meta name="description" content="Explore study options, application routes and practical planning for your study abroad destination." />
      <section className="guide-hero">
        <div className="guide-breadcrumb">
          <Link to="/public-site">Home</Link> / <Link to="/public-site#destinations">Destinations</Link> /{' '}
          <span>{guide.name}</span>
        </div>
        <div className="guide-hero-copy">
          <div className="eyebrow">DESTINATION GUIDE{guide.featured && ' · FEATURED'}</div>
          <h1>
            Study in <em>{guide.name}</em>
          </h1>
          <p>
            {guide.featured
              ? 'Explore university routes, language options and what to plan for your arrival.'
              : `Explore study options, application questions and practical planning for ${guide.name}.`}
          </p>
          <div className="actions">
            <Link className="button guide-cta" to={enquiryUrl}>
              Request free counselling <span>↗</span>
            </Link>
            <Link className="text-link" to={{ search: `?country=${key}`, hash: '#study-options' }}>
              Explore study options ↓
            </Link>
          </div>
        </div>
        <div className="guide-hero-img">
          <img src={guide.image} alt={guide.alt} />
        </div>
      </section>
      <div className="guide-layout">
        <aside className="guide-side">
          <b>IN THIS GUIDE</b>
          <Link to={{ search: `?country=${key}`, hash: '#overview' }}>Overview</Link>
          <Link to={{ search: `?country=${key}`, hash: '#study-options' }}>Study options</Link>
          <Link to={{ search: `?country=${key}`, hash: '#entry' }}>Entry questions</Link>
          <Link to={{ search: `?country=${key}`, hash: '#applications' }}>Applications</Link>
          <Link to={{ search: `?country=${key}`, hash: '#costs' }}>Costs &amp; funding</Link>
          <Link to={{ search: `?country=${key}`, hash: '#visa' }}>Visa preparation</Link>
          <Link to={{ search: `?country=${key}`, hash: '#arrival' }}>Arrival</Link>
          <Link to={{ search: `?country=${key}`, hash: '#faqs' }}>FAQs</Link>
          <Link className="side-cta" to="/public-site#enquiry">
            Request counselling ↗
          </Link>
        </aside>
        <article className="guide-content">
          <section id="overview">
            <div className="eyebrow">A ROUTE THAT FITS YOUR GOALS</div>
            <h2>Start with the right questions.</h2>
            <p>
              Study options, entry requirements and application routes vary by institution and programme. Use this guide to map
              the questions you’ll want to discuss with a counsellor and verify the details with your chosen institution.
            </p>
          </section>
          <section id="study-options">
            <div className="eyebrow">STUDY OPTIONS</div>
            <h2>More than one way to begin.</h2>
            <p>
              Programmes and entry routes vary. Foundation and pathway options can help some students meet preparation or entry
              requirements. Check availability and progression conditions with each institution.
            </p>
            <div className="level-grid">
              <div>
                <b>Foundation &amp; pathway</b>
                <p>Preparatory routes may help meet subject, academic or language expectations.</p>
              </div>
              <div>
                <b>Diploma</b>
                <p>Applied and subject-focused qualifications, where offered by institutions.</p>
              </div>
              <div>
                <b>Bachelor’s</b>
                <p>Undergraduate study. Direct entry and preparatory options depend on your prior education.</p>
              </div>
              <div>
                <b>Master’s</b>
                <p>Postgraduate study with programme-specific academic and language criteria.</p>
              </div>
              <div>
                <b>Doctoral &amp; research</b>
                <p>Research proposals, supervisors and funding arrangements may form part of the route.</p>
              </div>
            </div>
          </section>
          <section id="entry">
            <div className="eyebrow">ENTRY QUESTIONS</div>
            <h2>What might shape your eligibility?</h2>
            <div className="question-list">
              <p>
                <b>Academic background</b> — Institutions assess previous study and subject preparation. Some applicants may need
                a preparatory route.
              </p>
              <p>
                <b>Language evidence</b> — Requirements depend on teaching language, programme and institution; ask which tests or
                evidence are accepted.
              </p>
              <p>
                <b>Individual checks</b> — Additional assessments or documents may apply based on your qualifications and
                programme.
              </p>
            </div>
          </section>
          <section id="applications">
            <div className="eyebrow">APPLICATION STEPS</div>
            <h2>Know how your application will travel.</h2>
            <p>
              Some institutions accept applications directly; others use an application service or a specific route. Check
              deadlines, document formats and any conditions with the university.
            </p>
            <div className="guide-callout">
              <b>Student approval comes first.</b>
              <p>
                Your counsellor helps prepare the application and submits it with your approval where the institution permits. You
                review the details first and receive an update when it is sent.
              </p>
            </div>
          </section>
          <section id="costs">
            <div className="eyebrow">COSTS &amp; FUNDING</div>
            <h2>Plan the full picture.</h2>
            <p>
              Tuition and living costs vary by programme, institution and location. Build a personal estimate that includes study
              charges, accommodation, insurance, travel and visa-related costs.
            </p>
            <p>
              DreamScape’s counselling and consultancy services are free for students. Universities or partners pay commissions.
              Third-party charges such as tuition, applications, tests, visas and travel may still apply. Funding information is
              guidance; awards and eligibility depend on the provider.
            </p>
            <p className="estimate-label">
              Costs and funding details: confirm current amounts and eligibility with the institution and official sources before
              applying.
            </p>
          </section>
          <section id="visa">
            <div className="eyebrow">VISA PREPARATION</div>
            <h2>Prepare with current guidance.</h2>
            <p>
              DreamScape offers free visa preparation support, including document review, application form guidance, appointment
              guidance and interview preparation where applicable. Your counsellor checks which steps apply to your situation. You
              review the information and complete actions that authorities require you to do personally. Visa decisions rest with
              the relevant authorities.
            </p>
            <div className="official-links">
              <b>Official starting points</b>
              <div>
                {guide.sources.map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer">
                    {label} ↗
                  </a>
                ))}
              </div>
            </div>
          </section>
          <section id="arrival">
            <div className="eyebrow">ARRIVAL</div>
            <h2>Make space for the practical details.</h2>
            <p>
              Plan accommodation, travel, insurance, local registration or enrolment tasks, and any documents to carry. Your
              institution’s current arrival information is the best source for programme-specific instructions.
            </p>
          </section>
          <section id="faqs">
            <div className="eyebrow">COMMON QUESTIONS</div>
            <h2>A few things students ask.</h2>
            <details>
              <summary>Can I apply outside DreamScape’s partner network?</summary>
              <p>
                Yes. DreamScape can help you explore and apply to suitable universities worldwide, including non-partners. Your
                counsellor will explain the available support for your chosen programme.
              </p>
            </details>
            <details>
              <summary>Are DreamScape’s services free?</summary>
              <p>
                DreamScape’s counselling and consultancy services are free for students. Universities or partners pay commissions.
                University tuition, application charges, tests, visas, travel and other third-party costs may still apply.
              </p>
            </details>
            <details>
              <summary>Are entry requirements the same everywhere?</summary>
              <p>
                No. Requirements and routes vary by institution, programme and applicant. Confirm details with the university and
                relevant official guidance.
              </p>
            </details>
            <details>
              <summary>When will I hear back after enquiring?</summary>
              <p>
                Contact details, intake ownership and response times are awaiting confirmation. The preview form does not send
                enquiries to DreamScape.
              </p>
            </details>
          </section>
          <div className="guide-owner">
            <b>Guidance review details</b>
            <p>
              Team owner and review date to be assigned. Check costs, deadlines and current official requirements before
              publishing this guide.
            </p>
          </div>
        </article>
      </div>
      <section className="guide-end">
        <div>
          <div className="eyebrow">YOUR NEXT STEP</div>
          <h2>
            Want to talk through <em>your options?</em>
          </h2>
          <p>Share a few details and start a conversation with a counsellor.</p>
        </div>
        <Link className="button guide-cta" to={enquiryUrl}>
          Request free counselling <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
