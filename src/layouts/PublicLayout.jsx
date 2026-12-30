import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import publicCss from '../styles/public.css?inline';
import guideCss from '../styles/public-guide.css?inline';
import { guideKey } from '../data/guides';

const isMobile = () => window.matchMedia('(max-width: 700px)').matches;

const REVEAL =
  '.section-head,.country-card,.service-card,.steps article,.germany-copy,.about>div,.enquiry-form,.contact-strip>div';

export default function PublicLayout() {
  const { pathname, key } = useLocation();
  const [params] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const page = useRef(null);
  const onGuide = pathname.startsWith('/public-site/guide');

  useEffect(() => setMenuOpen(false), [key]);

  // Fade sections in on scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }),
      { threshold: 0.12 },
    );
    page.current.querySelectorAll(REVEAL).forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div ref={page}>
      <style>{publicCss + (onGuide ? guideCss : '')}</style>
      <meta name="theme-color" content="#f8f7f3" />
      <header className="topbar">
        <Link className="brand" to="/public-site" aria-label="DreamScape home">
          <img src="/assets/img/favicon.svg" alt="" />
          <span>
            dream<span>scape</span>
          </span>
        </Link>
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((o) => !o)}>
          <span></span>
          <span></span>
          <span></span>
          <b className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</b>
        </button>
        <nav id="main-nav" className={`nav ${menuOpen ? 'open' : ''}`}>
          <div className={`nav-dest ${destOpen ? 'open' : ''}`}>
            <Link
              to="/public-site#destinations"
              aria-expanded={destOpen}
              onClick={(e) => {
                if (!isMobile()) return;
                e.preventDefault(); // on phones this only opens the sub-menu
                setDestOpen((o) => !o);
              }}
            >
              Destinations <span aria-hidden="true">⌄</span>
            </Link>
            <div className="dest-menu">
              <Link to="/public-site/guide?country=germany">
                Germany <i>Featured guide</i>
              </Link>
              <Link to="/public-site/guide?country=usa">USA</Link>
              <Link to="/public-site/guide?country=uk">UK</Link>
              <Link to="/public-site/guide?country=canada">Canada</Link>
              <Link to="/public-site/guide?country=australia">Australia</Link>
              <Link to="/public-site#destinations">View all destinations →</Link>
            </div>
          </div>
          <Link to="/public-site#services">Services</Link>
          <Link to="/public-site#how">How it works</Link>
          <Link to="/public-site#about">About</Link>
          <Link to="/public-site#contact">Contact</Link>
        </nav>
        <Link className="button button-small" to="/public-site#enquiry">
          Request free counselling <span>↗</span>
        </Link>
      </header>
      <Outlet />
      <footer className="footer">
        <Link className="brand footer-brand" to="/public-site">
          <img src="/assets/img/favicon.svg" alt="" />
          <span>
            dream<span>scape</span>
          </span>
        </Link>
        <p>Thoughtful guidance for wherever your studies take you.</p>
        <div className="footer-links">
          <Link to="/public-site#destinations">Destinations</Link>
          <Link to="/public-site#services">Services</Link>
          <Link to="/public-site#how">How it works</Link>
          <Link to="/public-site#about">About</Link>
          <Link to="/public-site#about">Student stories</Link>
          <Link to="/public-site#contact">Contact</Link>
        </div>
        <div className="footer-bottom">
          <span>© DreamScape Overseas Education · Public design preview</span>
          <Link id="privacy" to="/public-site#enquiry">
            Privacy information to be confirmed
          </Link>
          <Link to="/">Existing prototype ↗</Link>
        </div>
      </footer>
      <Link className="mobile-cta" to={onGuide ? `/public-site?country=${guideKey(params)}#enquiry` : '/public-site#enquiry'}>
        Request free counselling <span>↗</span>
      </Link>
    </div>
  );
}
