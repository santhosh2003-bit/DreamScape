import { Link } from 'react-router-dom';
import PublicEnquiryForm from './PublicEnquiryForm';

export default function PublicHome() {
  return (
    <main>
      <title>DreamScape — Study abroad with a plan that fits you</title>
      <meta name="description" content="Explore study destinations and get free, personal study-abroad counselling from DreamScape." />
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot"></span> YOUR NEXT CHAPTER STARTS HERE
          </div>
          <h1>
            Study abroad with a plan <em>that fits you.</em>
          </h1>
          <p>From choosing a course to preparing for your visa, get thoughtful guidance for the decisions ahead.</p>
          <div className="actions">
            <Link className="button" to="/public-site#enquiry">
              Request free counselling <span>↗</span>
            </Link>
            <Link className="text-link" to="/public-site#destinations">
              Explore destinations <span>↓</span>
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-icon">✳</span>
            <span>
              <b>Free for students</b>
              <br />
              Guidance shaped around your goals
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <img src="/assets/img/hero-campus-walk.jpg" alt="Students walking together on a university campus" />
          <div className="photo-tag">
            <span>✦</span> Your future, thoughtfully planned
          </div>
          <div className="photo-index">
            01 <i></i> 05
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          GO
          <br />
          <span>
            YOUR
            <br />
            WAY
          </span>{' '}
          ↗
        </div>
      </section>
      <section id="destinations" className="section destinations">
        <div className="section-head">
          <div>
            <div className="eyebrow">FIND YOUR PLACE</div>
            <h2>
              A world of <em>possibilities.</em>
            </h2>
          </div>
          <p>Explore five destinations and the study routes each one can offer. Not sure yet? We’ll help you compare.</p>
        </div>
        <div className="country-grid">
          <Link className="country-card country-feature" to="/public-site/guide?country=germany">
            <img src="/assets/img/germany.jpg" alt="Historic German city beside a river" />
            <div className="country-info">
              <span className="country-kicker">FEATURED GUIDE · 01</span>
              <h3>Germany</h3>
              <p>Explore university routes, language options and what to plan for your arrival.</p>
              <span className="card-link">
                Explore Germany guide <b>↗</b>
              </span>
            </div>
            <span className="country-number">01</span>
          </Link>
          <Link className="country-card" to="/public-site/guide?country=usa">
            <img src="/assets/img/usa.jpg" alt="University campus in the United States" />
            <div className="country-info">
              <span className="country-kicker">02 · DESTINATION GUIDE</span>
              <h3>United States</h3>
              <span className="card-link">
                Explore guide <b>↗</b>
              </span>
            </div>
          </Link>
          <Link className="country-card" to="/public-site/guide?country=uk">
            <img src="/assets/img/uk.jpg" alt="University building in the United Kingdom" />
            <div className="country-info">
              <span className="country-kicker">03 · DESTINATION GUIDE</span>
              <h3>United Kingdom</h3>
              <span className="card-link">
                Explore guide <b>↗</b>
              </span>
            </div>
          </Link>
          <Link className="country-card" to="/public-site/guide?country=canada">
            <img src="/assets/img/canada.jpg" alt="Canadian university campus" />
            <div className="country-info">
              <span className="country-kicker">04 · DESTINATION GUIDE</span>
              <h3>Canada</h3>
              <span className="card-link">
                Explore guide <b>↗</b>
              </span>
            </div>
          </Link>
          <Link className="country-card" to="/public-site/guide?country=australia">
            <img src="/assets/img/australia.jpg" alt="University grounds in Australia" />
            <div className="country-info">
              <span className="country-kicker">05 · DESTINATION GUIDE</span>
              <h3>Australia</h3>
              <span className="card-link">
                Explore guide <b>↗</b>
              </span>
            </div>
          </Link>
        </div>
      </section>
      <section id="services" className="section services">
        <div className="section-head">
          <div>
            <div className="eyebrow">HERE FOR YOUR NEXT STEP</div>
            <h2>
              Good guidance, <em>all the way.</em>
            </h2>
          </div>
          <p>Practical, personal support to help you make informed choices at every stage.</p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="service-icon">01</span>
            <h3>Find your direction</h3>
            <p>Talk through your goals, background and preferences to explore study options that fit.</p>
            <Link to="/public-site#enquiry">Start a conversation ↗</Link>
          </article>
          <article className="service-card">
            <span className="service-icon">02</span>
            <h3>Choose with clarity</h3>
            <p>Compare suitable universities and programmes, including options beyond our partner network.</p>
            <Link to="/public-site#enquiry">Discuss your shortlist ↗</Link>
          </article>
          <article className="service-card">
            <span className="service-icon">03</span>
            <h3>Prepare your application</h3>
            <p>Your counsellor helps prepare your application. You review and approve it before submission.</p>
            <Link to="/public-site#how">See how it works ↗</Link>
          </article>
          <article className="service-card">
            <span className="service-icon">04</span>
            <h3>Get ready to go</h3>
            <p>Get visa document review, form and appointment guidance, and interview preparation where applicable.</p>
            <Link to="/public-site#enquiry">Ask about visa support ↗</Link>
          </article>
        </div>
        <div className="free-note">
          <span>✳</span>
          <p>
            <b>Our counselling and consultancy are free for students.</b> DreamScape receives commissions from universities or
            partners. Tuition, application charges, tests, visas, travel and other third-party costs may still apply.
          </p>
        </div>
        <div className="service-extra">
          <div>
            <span className="eyebrow">ALSO HERE TO HELP</span>
            <h3>Support that meets you where you are.</h3>
          </div>
          <p>
            Scholarship and funding guidance, arrival planning, and referrals to external exam-coaching teachers or institutes.
            Coaching providers set their own fees; we explain any applicable fee before a referral.
          </p>
        </div>
      </section>
      <section id="how" className="section how">
        <div className="how-intro">
          <div className="eyebrow">A CLEARER PATH FORWARD</div>
          <h2>
            One step at a <em>time.</em>
          </h2>
          <p>Your counsellor can guide the process. You stay informed and in control of every decision.</p>
          <Link className="button button-light" to="/public-site#enquiry">
            Let’s talk about your plans ↗
          </Link>
        </div>
        <div className="steps">
          <article>
            <span>01</span>
            <div>
              <h3>First conversation</h3>
              <p>Share your goals, background, preferred study level and questions.</p>
              <small>YOU share · COUNSELLOR listens</small>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Explore a shortlist</h3>
              <p>Discuss suitable programmes, entry requirements, costs and deadlines.</p>
              <small>TOGETHER compare · YOU decide</small>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Prepare your application</h3>
              <p>Your counsellor helps prepare materials. You review the details and give approval before submission.</p>
              <small>YOU review and approve</small>
            </div>
          </article>
          <article>
            <span>04</span>
            <div>
              <h3>Submit and review offers</h3>
              <p>
                Where the institution permits, your counsellor submits the approved application and shares confirmation. You
                complete any steps that must be done personally.
              </p>
              <small>INSTITUTIONS make admission decisions</small>
            </div>
          </article>
          <article>
            <span>05</span>
            <div>
              <h3>Prepare for what’s next</h3>
              <p>Discuss visa preparation, next steps and departure planning for your route.</p>
              <small>YOU complete official personal actions</small>
            </div>
          </article>
        </div>
      </section>
      <section className="germany-feature">
        <div className="germany-image">
          <img src="/assets/img/rwth-lab.jpg" alt="Students working in a German university laboratory" />
          <div className="image-caption">A closer look at studying in Germany</div>
        </div>
        <div className="germany-copy">
          <div className="eyebrow">DESTINATION SPOTLIGHT · 01</div>
          <h2>
            Germany has a route. <em>Let’s find yours.</em>
          </h2>
          <p>
            Academic eligibility, language evidence, APS, application routes and financial planning can all depend on your
            circumstances and programme.
          </p>
          <ul>
            <li>Explore preparatory and direct-entry possibilities</li>
            <li>Understand university and uni-assist application routes</li>
            <li>Plan for conditions, visa preparation and arrival</li>
          </ul>
          <Link className="button" to="/public-site/guide?country=germany">
            Explore the Germany guide <span>↗</span>
          </Link>
          <div className="guide-sources">
            <span>OFFICIAL STARTING POINTS</span>
            <a href="https://www.daad.in/" target="_blank" rel="noreferrer">
              DAAD India ↗
            </a>
            <a href="https://aps-india.de/" target="_blank" rel="noreferrer">
              APS India ↗
            </a>
            <a href="https://www.uni-assist.de/en/how-to-apply/plan-your-application/" target="_blank" rel="noreferrer">
              uni-assist ↗
            </a>
            <a href="https://india.diplo.de/" target="_blank" rel="noreferrer">
              German Missions in India ↗
            </a>
          </div>
        </div>
      </section>
      <section id="about" className="section about">
        <div>
          <div className="eyebrow">A MORE PERSONAL KIND OF GUIDANCE</div>
          <h2>
            Good plans begin with <em>a conversation.</em>
          </h2>
          <p>
            DreamScape helps students explore study options around the world and move forward with a clearer understanding of
            their choices.
          </p>
          <p>
            We can help you consider suitable universities worldwide, including options outside our partner network.
            Recommendations should make academic fit, costs, language requirements and deadlines clear.
          </p>
          <div className="team-placeholder">
            <span>✳</span>
            <p>
              <b>A real introduction is on its way.</b>
              <br />
              Our team and approved student stories will appear here when details and permission are confirmed.
            </p>
          </div>
        </div>
        <div className="about-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="art-core">
            DS<span>✳</span>
          </div>
          <div className="art-label label-top">YOUR GOALS</div>
          <div className="art-label label-right">REAL OPTIONS</div>
          <div className="art-label label-bottom">CLEAR NEXT STEPS</div>
        </div>
      </section>
      <section id="enquiry" className="section enquiry">
        <div className="enquiry-copy">
          <div className="eyebrow">YOUR FIRST STEP</div>
          <h2>
            Tell us where you’d <em>like to go.</em>
          </h2>
          <p>
            Share a few details so a counsellor can start a useful conversation. You can choose a contact preference and leave the
            message blank.
          </p>
          <div className="enquiry-free">
            <span>✳</span>
            <p>
              <b>There’s no consultancy fee for students.</b>
              <br />
              Third-party charges such as tuition, tests and visas may apply.
            </p>
          </div>
        </div>
        <PublicEnquiryForm />
      </section>
      <section id="contact" className="contact-strip">
        <div>
          <div className="eyebrow">WE’RE HERE WHEN YOU’RE READY</div>
          <h2>
            Let’s talk about <em>your next step.</em>
          </h2>
        </div>
        <div className="contact-options">
          <Link to="/public-site#enquiry">
            <span>01</span>
            <b>Send an enquiry</b>
            <i>↗</i>
          </Link>
          <div className="contact-pending">
            <span>02</span>
            <b>WhatsApp</b>
            <small>Contact details to be confirmed</small>
          </div>
          <div className="contact-pending">
            <span>03</span>
            <b>Call DreamScape</b>
            <small>Phone details to be confirmed</small>
          </div>
        </div>
      </section>
    </main>
  );
}
